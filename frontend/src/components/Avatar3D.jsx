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
 * portrait-blink.png is the same photo with only the right eye closed; it is
 * shown for a moment when the visitor hovers the avatar.
 */
const PORTRAIT_URL = "/assets/portrait.png";
const BLINK_URL = "/assets/portrait-blink.png";
const DEPTH_URL = "/assets/portrait-depth.png";
const DEPTH_RELIEF = 0.62; // forward depth of the brightest relief point
const SEGMENTS = 144;

const HOVER_SCALE = 1.055;
const HOVER_LIFT = 0.1; // world units; the avatar also pops toward the camera
const HOVER_POP = 0.34;
const BLINK_DELAY_MS = 90;
const BLINK_HOLD_MS = 280;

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

const PhotoRelief = ({ mx, my, hovered, closed }) => {
  const group = useRef(null);
  const hoveredRef = useRef(hovered);
  hoveredRef.current = hovered;
  const pose = useRef({ scale: 1, lift: 0, pop: 0 });
  const colorMap = useLoader(THREE.TextureLoader, PORTRAIT_URL);
  const blinkMap = useLoader(THREE.TextureLoader, BLINK_URL);
  const depthMap = useLoader(THREE.TextureLoader, DEPTH_URL);
  const { viewport } = useThree();

  // Same framing as object-contain object-bottom for the square portrait.
  const fit = Math.min(viewport.width, viewport.height);
  const offsetY = -(viewport.height - fit) / 2;

  useEffect(() => {
    colorMap.colorSpace = THREE.SRGBColorSpace;
    colorMap.anisotropy = 8;
    colorMap.needsUpdate = true;

    blinkMap.colorSpace = THREE.SRGBColorSpace;
    blinkMap.anisotropy = 8;
    blinkMap.needsUpdate = true;

    depthMap.colorSpace = THREE.NoColorSpace;
    depthMap.needsUpdate = true;
  }, [colorMap, blinkMap, depthMap]);

  // Build the relief: push every vertex of the plane by its depth value.
  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(fit, fit, SEGMENTS, SEGMENTS);
    const { size, table } = readDepth(depthMap.image);
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    const max = size - 1;

    for (let i = 0; i < pos.count; i += 1) {
      const col = Math.round(THREE.MathUtils.clamp(uv.getX(i), 0, 1) * max);
      // Plane UVs have v = 1 at the top, canvas rows have 0 at the top.
      const row = Math.round((1 - THREE.MathUtils.clamp(uv.getY(i), 0, 1)) * max);
      pos.setZ(i, table[row * size + col] * DEPTH_RELIEF);
    }

    pos.needsUpdate = true;
    geo.computeVertexNormals();
    geo.computeBoundingSphere();
    return geo;
  }, [fit, depthMap]);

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

    // Hover: rise out of place, scale up, and pop toward the camera.
    // The bottom edge stays anchored while the photo grows.
    const p = pose.current;
    const on = hoveredRef.current;
    p.scale = THREE.MathUtils.damp(p.scale, on ? HOVER_SCALE : 1, 10, dt);
    p.lift = THREE.MathUtils.damp(p.lift, on ? HOVER_LIFT : 0, 9, dt);
    p.pop = THREE.MathUtils.damp(p.pop, on ? HOVER_POP : 0, 9, dt);

    g.scale.setScalar(p.scale);
    g.position.y = offsetY - (fit / 2) * (p.scale - 1) + p.lift;
    g.position.z = p.pop + (reduce ? 0 : Math.sin(t * 0.9) * 0.05);
  });

  return (
    <group ref={group} position={[0, offsetY, 0]}>
      <mesh geometry={geometry}>
        <meshStandardMaterial
          map={closed ? blinkMap : colorMap}
          transparent
          alphaTest={0.02}
          roughness={0.92}
          metalness={0}
          side={THREE.FrontSide}
        />
      </mesh>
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
  const [winking, setWinking] = useState(false);

  // One quick wink of the right eye each time the visitor hovers the avatar.
  useEffect(() => {
    if (!hovered) {
      setWinking(false);
      return undefined;
    }
    const closeTimer = setTimeout(() => setWinking(true), BLINK_DELAY_MS);
    const openTimer = setTimeout(
      () => setWinking(false),
      BLINK_DELAY_MS + BLINK_HOLD_MS,
    );
    return () => {
      clearTimeout(closeTimer);
      clearTimeout(openTimer);
    };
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
            <PhotoRelief mx={mx} my={my} hovered={hovered} closed={winking} />
          </Canvas>
        </Suspense>
      </WebGLBoundary>
      {/* Hover target covers the photo area, not the empty top fifth of the card. */}
      <div
        aria-hidden="true"
        className="pointer-events-auto absolute inset-x-0 bottom-0 h-[80%]"
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
      />
    </div>
  );
};

export default Avatar3D;
