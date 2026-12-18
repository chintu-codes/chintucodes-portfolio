import React, {
  Component,
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import * as THREE from "three";

/*
 * Photo-based 3D avatar.
 *
 * The real portrait.png is the colour texture on a subdivided relief mesh.
 * portrait-depth.png only pushes the face, hair and torso forward, so the
 * person stays exactly as in the photo while the surface gets real depth.
 *
 * wink-atlas.webp is a tiny strip of eyelid frames cut over the same photo.
 * During a hover wink, a small overlay plane on the eye swaps frames so the
 * upper lid comes down and the lower lid rises like a short video.
 */
const PORTRAIT_URL = "/assets/portrait.png";
const DEPTH_URL = "/assets/portrait-depth.png";
const WINK_ATLAS_URL = "/assets/wink-atlas.webp";
const DEPTH_RELIEF = 0.62; // forward depth of the brightest relief point
const SEGMENTS = 144;

// Eye patch in 1024 px portrait space. Keep in sync with the atlas generator.
const WINK_PATCH = { x: 398, y: 247, w: 100, h: 88 };
const WINK_FRAMES = 10;
const WINK_FRAME_MS = 36;
const WINK_DELAY_MS = 60;
const EYE_OVERLAY_OFFSET = 0.012;

// Hover pose: bigger, lifted up, and forward toward the viewer.
const HOVER_SCALE = 1.1;
const HOVER_LIFT = 0.68; // world units
const HOVER_POP = 0.5;

const PortraitImg = ({ className = "" }) => (
  <img
    src={PORTRAIT_URL}
    alt=""
    aria-hidden="true"
    draggable={false}
    className={`h-full w-full select-none object-contain object-bottom ${className}`}
  />
);

/* Read the grayscale depth map into a small lookup table once. */
const readDepth = (image) => {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(image, 0, 0, size, size);
  const pixels = ctx.getImageData(0, 0, size, size).data;
  const table = new Float32Array(size * size);
  for (let i = 0; i < table.length; i += 1) {
    table[i] = pixels[i * 4] / 255;
  }
  return { size, table };
};

/* Sample the depth table with plane UVs (u from left, v from bottom). */
const sampleDepth = ({ size, table }, u, v) => {
  const max = size - 1;
  const col = Math.round(THREE.MathUtils.clamp(u, 0, 1) * max);
  // Plane UVs have v = 1 at the top; canvas rows have 0 at the top.
  const row = Math.round((1 - THREE.MathUtils.clamp(v, 0, 1)) * max);
  return table[row * size + col];
};

const PhotoRelief = ({ mx, my, hovered, winkFrame }) => {
  const group = useRef(null);
  const hoveredRef = useRef(hovered);
  hoveredRef.current = hovered;
  const pose = useRef({ scale: 1, lift: 0, pop: 0 });
  const colorMap = useLoader(THREE.TextureLoader, PORTRAIT_URL);
  const depthMap = useLoader(THREE.TextureLoader, DEPTH_URL);
  const winkAtlas = useLoader(THREE.TextureLoader, WINK_ATLAS_URL);
  const { viewport } = useThree();

  // Same framing as object-contain object-bottom for the square portrait.
  const fit = Math.min(viewport.width, viewport.height);
  const offsetY = -(viewport.height - fit) / 2;

  useEffect(() => {
    colorMap.colorSpace = THREE.SRGBColorSpace;
    colorMap.anisotropy = 8;
    colorMap.needsUpdate = true;

    winkAtlas.colorSpace = THREE.SRGBColorSpace;
    winkAtlas.anisotropy = 8;
    winkAtlas.needsUpdate = true;

    depthMap.colorSpace = THREE.NoColorSpace;
    depthMap.needsUpdate = true;
  }, [colorMap, winkAtlas, depthMap]);

  const depth = useMemo(() => readDepth(depthMap.image), [depthMap]);

  // One small texture per eyelid frame, all sharing the atlas image.
  const winkMaps = useMemo(
    () =>
      Array.from({ length: WINK_FRAMES }, (_, i) => {
        const tex = winkAtlas.clone();
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 8;
        tex.wrapS = THREE.ClampToEdgeWrapping;
        tex.wrapT = THREE.ClampToEdgeWrapping;
        tex.repeat.set(1 / WINK_FRAMES, 1);
        tex.offset.set(i / WINK_FRAMES, 0);
        tex.needsUpdate = true;
        return tex;
      }),
    [winkAtlas],
  );

  useEffect(() => () => winkMaps.forEach((tex) => tex.dispose()), [winkMaps]);

  // Build the relief: push every vertex of the plane by its depth value.
  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(fit, fit, SEGMENTS, SEGMENTS);
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;

    for (let i = 0; i < pos.count; i += 1) {
      pos.setZ(i, sampleDepth(depth, uv.getX(i), uv.getY(i)) * DEPTH_RELIEF);
    }

    pos.needsUpdate = true;
    geo.computeVertexNormals();
    geo.computeBoundingSphere();
    return geo;
  }, [fit, depth]);

  // Position and size of the eye patch on the portrait plane.
  const eyeUV = useMemo(() => {
    const { x, y, w, h } = WINK_PATCH;
    return {
      halfW: (fit * w) / 1024 / 2,
      halfH: (fit * h) / 1024 / 2,
      centerX: ((x + w / 2) / 1024 - 0.5) * fit,
      centerY: (0.5 - (y + h / 2) / 1024) * fit,
    };
  }, [fit]);

  // Small overlay mesh that hugs the same relief as the face around the eye.
  const eyeGeometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(eyeUV.halfW * 2, eyeUV.halfH * 2, 20, 18);
    const pos = geo.attributes.position;

    for (let i = 0; i < pos.count; i += 1) {
      const baseX = pos.getX(i) + eyeUV.centerX;
      const baseY = pos.getY(i) + eyeUV.centerY;
      const u = baseX / fit + 0.5;
      const v = baseY / fit + 0.5;
      pos.setZ(
        i,
        sampleDepth(depth, u, v) * DEPTH_RELIEF + EYE_OVERLAY_OFFSET,
      );
    }

    pos.needsUpdate = true;
    geo.computeVertexNormals();
    geo.computeBoundingSphere();
    return geo;
  }, [fit, depth, eyeUV]);

  const reduce = useMemo(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    [],
  );

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;

    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const px = reduce || !mx ? 0 : mx.get();
    const py = reduce || !my ? 0 : my.get();

    // Small turn toward the cursor plus a slow idle sway.
    const idleY = reduce ? 0 : Math.sin(t * 0.55) * 0.028;
    const idleX = reduce ? 0 : Math.sin(t * 0.8) * 0.012;
    const targetY = px * 0.16 + idleY;
    const targetX = -py * 0.075 + idleX;

    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, targetY, 0.08);
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, targetX, 0.08);

    // Hover: rise out of place and out of the card, scale up, and pop toward
    // the camera. The bottom edge stays anchored while the photo grows.
    const p = pose.current;
    const on = hoveredRef.current;
    p.scale = THREE.MathUtils.damp(p.scale, on ? HOVER_SCALE : 1, 10, dt);
    p.lift = THREE.MathUtils.damp(p.lift, on ? HOVER_LIFT : 0, 9, dt);
    p.pop = THREE.MathUtils.damp(p.pop, on ? HOVER_POP : 0, 9, dt);

    g.scale.setScalar(p.scale);
    g.position.y = offsetY - (fit / 2) * (p.scale - 1) + p.lift;
    g.position.z = p.pop + (reduce ? 0 : Math.sin(t * 0.9) * 0.05);
  });

  const frameMap =
    winkFrame !== null && winkMaps[winkFrame] ? winkMaps[winkFrame] : winkMaps[0];

  return (
    <group ref={group} position={[0, offsetY, 0]}>
      <mesh geometry={geometry}>
        <meshStandardMaterial
          map={colorMap}
          transparent
          alphaTest={0.02}
          roughness={0.92}
          metalness={0}
          side={THREE.FrontSide}
        />
      </mesh>
      {winkFrame !== null && (
        <mesh
          geometry={eyeGeometry}
          position={[eyeUV.centerX, eyeUV.centerY, 0]}
          renderOrder={2}
        >
          <meshStandardMaterial
            map={frameMap}
            transparent
            alphaTest={0.02}
            depthWrite={false}
            roughness={0.92}
            metalness={0}
            polygonOffset
            polygonOffsetFactor={-2}
            polygonOffsetUnits={-2}
          />
        </mesh>
      )}
    </group>
  );
};

/* If WebGL or the textures fail, show the same real portrait as a flat image. */
class WebGLBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) return <PortraitImg />;
    return this.props.children;
  }
}

const Avatar3D = ({ mx, my }) => {
  const [hovered, setHovered] = useState(false);
  const [winkFrame, setWinkFrame] = useState(null);

  // Play one short eyelid wink each time the visitor hovers the avatar.
  useEffect(() => {
    if (!hovered) {
      setWinkFrame(null);
      return undefined;
    }

    const timers = [];
    for (let i = 0; i < WINK_FRAMES; i += 1) {
      timers.push(
        setTimeout(() => setWinkFrame(i), WINK_DELAY_MS + i * WINK_FRAME_MS),
      );
    }
    timers.push(
      setTimeout(
        () => setWinkFrame(null),
        WINK_DELAY_MS + WINK_FRAMES * WINK_FRAME_MS,
      ),
    );

    return () => timers.forEach((timer) => clearTimeout(timer));
  }, [hovered]);

  return (
    <div
      role="img"
      aria-label="3D avatar of Om Srivastava, built from his portrait photo"
      className="relative h-full w-full"
    >
      <WebGLBoundary>
        <Suspense fallback={<PortraitImg />}>
          <Canvas
            flat
            dpr={[1, 2]}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
            camera={{ position: [0, 0, 7.1], fov: 32 }}
            style={{ width: "100%", height: "100%", pointerEvents: "none" }}
          >
            <ambientLight intensity={1.5} color="#fff7ec" />
            <directionalLight position={[3.5, 4.5, 6]} intensity={1.6} color="#fff3df" />
            <directionalLight position={[-4, 1.5, 5]} intensity={0.7} color="#c7d2ff" />
            <directionalLight position={[-3.5, 3, -2.5]} intensity={1.1} color="#f3d9a4" />
            <PhotoRelief
              mx={mx}
              my={my}
              hovered={hovered}
              winkFrame={winkFrame}
            />
          </Canvas>
        </Suspense>
      </WebGLBoundary>
      {/* Hover target covers the photo area and the space it pops out into. */}
      <div
        aria-hidden="true"
        className="pointer-events-auto absolute -inset-x-12 -top-16 bottom-0"
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
      />
    </div>
  );
};

export default Avatar3D;
