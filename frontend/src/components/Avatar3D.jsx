import React, { Component, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const SKIN = "#e2a176";
const WHITE = "#f7f3ea";
const HAIR = "#2a1a12";
const BEARD = "#231510";
const FRAME = "#15120f";
const VEST = "#1b1b20";
const COLLAR = "#16161a";
const SHIRT = "#6f1f2c";
const MOUTH = "#3a130f";

/* Small smooth shapes used to build the stylized character. */
const Blob = ({ r = 1, color = SKIN, rough = 0.6, metal = 0, pos, scale, rot }) => (
  <mesh position={pos} scale={scale} rotation={rot}>
    <sphereGeometry args={[r, 40, 28]} />
    <meshStandardMaterial color={color} roughness={rough} metalness={metal} />
  </mesh>
);

const Pill = ({ r, len, color = SKIN, rough = 0.6, pos, scale, rot }) => (
  <mesh position={pos} scale={scale} rotation={rot}>
    <capsuleGeometry args={[r, len, 12, 24]} />
    <meshStandardMaterial color={color} roughness={rough} />
  </mesh>
);

const Bust = ({ mx, my }) => {
  const root = useRef(null);
  const head = useRef(null);

  const reduce = useMemo(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    [],
  );

  useFrame((state) => {
    const g = root.current;
    const h = head.current;
    if (!g || !h) return;

    const t = state.clock.elapsedTime;
    const px = mx ? mx.get() : 0;
    const py = my ? my.get() : 0;

    // Idle life: slow sway + breathing bob.
    const sway = reduce ? 0 : Math.sin(t * 0.6) * 0.12;
    const bob = reduce ? 0 : Math.sin(t * 1.4) * 0.045;

    // Whole bust follows cursor, head follows a bit more.
    g.position.y = -0.1 + bob;
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, px * 0.22 + sway, 0.08);
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, py * 0.08, 0.08);

    h.rotation.y = THREE.MathUtils.lerp(
      h.rotation.y,
      px * 0.38 + (reduce ? 0 : Math.sin(t * 0.9) * 0.06),
      0.09,
    );
    h.rotation.x = THREE.MathUtils.lerp(h.rotation.x, -py * 0.2, 0.09);
    h.rotation.z = THREE.MathUtils.lerp(
      h.rotation.z,
      reduce ? 0 : Math.sin(t * 1.1) * 0.025,
      0.08,
    );
  });

  return (
    <group ref={root} position={[0, -0.1, 0]}>
      {/* ---------- Body ---------- */}
      {/* neck */}
      <mesh position={[0, 0.02, -0.04]}>
        <cylinderGeometry args={[0.27, 0.3, 0.7, 32]} />
        <meshStandardMaterial color={SKIN} roughness={0.6} />
      </mesh>
      {/* inner shirt strip */}
      <mesh position={[0, -0.34, 0.31]}>
        <boxGeometry args={[0.1, 0.22, 0.06]} />
        <meshStandardMaterial color={SHIRT} roughness={0.7} />
      </mesh>
      {/* mandarin collar */}
      <mesh position={[0, -0.28, -0.02]}>
        <cylinderGeometry args={[0.36, 0.43, 0.3, 32]} />
        <meshStandardMaterial color={COLLAR} roughness={0.6} />
      </mesh>
      {/* torso / vest */}
      <mesh position={[0, -1.08, -0.02]} scale={[1, 1, 0.62]}>
        <cylinderGeometry args={[0.78, 1.02, 1.35, 48]} />
        <meshStandardMaterial color={VEST} roughness={0.65} metalness={0.05} />
      </mesh>
      {/* shoulders */}
      <Blob r={0.8} color={VEST} rough={0.65} pos={[0, -0.52, -0.02]} scale={[1.24, 0.6, 0.66]} />
      {/* shirt sleeves */}
      <Pill r={0.28} len={0.72} color={SHIRT} rough={0.75} pos={[-1.0, -1.14, -0.03]} scale={[1, 1, 0.85]} />
      <Pill r={0.28} len={0.72} color={SHIRT} rough={0.75} pos={[1.0, -1.14, -0.03]} scale={[1, 1, 0.85]} />
      {/* vest buttons */}
      <Blob r={0.05} color="#2c2c33" rough={0.4} metal={0.3} pos={[0, -0.8, 0.53]} scale={[1, 1, 0.5]} />
      <Blob r={0.05} color="#2c2c33" rough={0.4} metal={0.3} pos={[0, -1.08, 0.56]} scale={[1, 1, 0.5]} />
      <Blob r={0.05} color="#2c2c33" rough={0.4} metal={0.3} pos={[0, -1.36, 0.59]} scale={[1, 1, 0.5]} />
      {/* pocket square */}
      <mesh position={[0.4, -0.92, 0.46]} rotation={[0, 0, 0.18]}>
        <boxGeometry args={[0.2, 0.11, 0.04]} />
        <meshStandardMaterial color={SHIRT} roughness={0.7} />
      </mesh>

      {/* ---------- Head ---------- */}
      <group ref={head} position={[0, 0.62, 0]}>
        {/* skull */}
        <Blob r={0.78} pos={[0, 0.1, 0]} scale={[1, 1.05, 0.94]} />
        {/* ears */}
        <Blob r={0.16} pos={[-0.77, 0.04, -0.02]} scale={[0.5, 1, 0.78]} />
        <Blob r={0.16} pos={[0.77, 0.04, -0.02]} scale={[0.5, 1, 0.78]} />
        {/* nose */}
        <Blob r={0.115} pos={[0, -0.02, 0.74]} scale={[1, 0.95, 1.15]} />

        {/* eyes */}
        {[-0.3, 0.3].map((x) => (
          <group key={`eye-${x}`}>
            <Blob r={0.14} color={WHITE} rough={0.25} pos={[x, 0.15, 0.63]} scale={[1, 1, 0.6]} />
            <Blob r={0.08} color="#3b2416" rough={0.2} pos={[x, 0.15, 0.72]} scale={[1, 1, 0.45]} />
            <Blob r={0.045} color="#120c08" rough={0.2} pos={[x, 0.15, 0.745]} scale={[1, 1, 0.5]} />
            <Blob r={0.022} color="#ffffff" rough={0.1} pos={[x - 0.03, 0.185, 0.775]} />
          </group>
        ))}

        {/* eyebrows */}
        <Pill r={0.048} len={0.24} color={HAIR} rough={0.85} pos={[-0.31, 0.42, 0.63]} rot={[0, 0.25, Math.PI / 2 - 0.12]} />
        <Pill r={0.048} len={0.24} color={HAIR} rough={0.85} pos={[0.31, 0.42, 0.63]} rot={[0, -0.25, Math.PI / 2 + 0.12]} />

        {/* glasses */}
        {[-0.31, 0.31].map((x) => (
          <group key={`frame-${x}`}>
            <mesh position={[x, 0.15, 0.76]} scale={[1.14, 0.95, 1]}>
              <torusGeometry args={[0.235, 0.048, 14, 48]} />
              <meshStandardMaterial color={FRAME} roughness={0.3} metalness={0.2} />
            </mesh>
            <mesh position={[x, 0.15, 0.752]} scale={[1.14, 0.95, 1]}>
              <circleGeometry args={[0.23, 32]} />
              <meshPhysicalMaterial color="#cfe4ff" transparent opacity={0.12} roughness={0.05} />
            </mesh>
            <Pill r={0.04} len={0.66} color={FRAME} rough={0.3} pos={[x > 0 ? 0.7 : -0.7, 0.18, 0.4]} rot={[Math.PI / 2, 0, 0]} />
          </group>
        ))}
        <Pill r={0.045} len={0.16} color={FRAME} rough={0.3} pos={[0, 0.21, 0.78]} rot={[0, 0, Math.PI / 2]} />

        {/* hair */}
        <Blob r={0.58} color={HAIR} rough={0.85} pos={[0, 0.72, -0.1]} scale={[1.3, 0.82, 1.15]} />
        <Blob r={0.32} color={HAIR} rough={0.85} pos={[-0.6, 0.52, -0.05]} scale={[0.95, 1.05, 1]} />
        <Blob r={0.32} color={HAIR} rough={0.85} pos={[0.6, 0.52, -0.05]} scale={[0.95, 1.05, 1]} />
        <Blob r={0.34} color={HAIR} rough={0.85} pos={[0.1, 0.9, 0.28]} scale={[1.1, 0.85, 0.9]} />
        <Blob r={0.3} color={HAIR} rough={0.85} pos={[-0.35, 0.82, 0.3]} scale={[1.05, 0.9, 0.9]} />
        <Blob r={0.28} color={HAIR} rough={0.85} pos={[0.42, 0.78, 0.24]} scale={[1, 0.9, 0.95]} />
        <Blob r={0.52} color={HAIR} rough={0.85} pos={[0, 0.45, -0.42]} scale={[1.2, 1, 0.75]} />
        <Pill r={0.075} len={0.26} color={HAIR} rough={0.85} pos={[-0.72, 0.22, 0.2]} rot={[0.15, 0, 0]} />
        <Pill r={0.075} len={0.26} color={HAIR} rough={0.85} pos={[0.72, 0.22, 0.2]} rot={[0.15, 0, 0]} />

        {/* beard */}
        <Blob r={0.42} color={BEARD} rough={0.9} pos={[0, -0.58, 0.4]} scale={[1.12, 0.55, 0.7]} />
        <Blob r={0.19} color={BEARD} rough={0.9} pos={[-0.44, -0.38, 0.3]} scale={[0.85, 1.15, 0.95]} />
        <Blob r={0.19} color={BEARD} rough={0.9} pos={[0.44, -0.38, 0.3]} scale={[0.85, 1.15, 0.95]} />
        <Blob r={0.22} color={BEARD} rough={0.9} pos={[0, -0.68, 0.46]} scale={[0.95, 0.72, 0.65]} />
        <Pill r={0.085} len={0.56} color={BEARD} rough={0.9} pos={[-0.65, -0.04, 0.28]} rot={[0.2, 0, 0]} />
        <Pill r={0.085} len={0.56} color={BEARD} rough={0.9} pos={[0.65, -0.04, 0.28]} rot={[0.2, 0, 0]} />
        <Pill r={0.052} len={0.2} color={BEARD} rough={0.9} pos={[-0.17, -0.17, 0.69]} rot={[0, 0, 1.75]} />
        <Pill r={0.052} len={0.2} color={BEARD} rough={0.9} pos={[0.17, -0.17, 0.69]} rot={[0, 0, -1.75]} />

        {/* smile */}
        <Blob r={0.125} color={MOUTH} rough={0.5} pos={[0, -0.29, 0.61]} scale={[1.5, 0.55, 0.35]} />
        <Pill r={0.034} len={0.14} color="#f6f1e6" rough={0.3} pos={[0, -0.275, 0.64]} rot={[0, 0, Math.PI / 2]} />
      </group>
    </group>
  );
};

/* If WebGL is not available, show the old image instead. */
class WebGLBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return (
        <img
          src="/assets/portrait.png"
          alt="Portrait"
          className="h-full w-full object-contain object-bottom"
        />
      );
    }
    return this.props.children;
  }
}

const Avatar3D = ({ mx, my }) => (
  <div
    role="img"
    aria-label="3D avatar of Om Srivastava"
    className="relative h-full w-full"
  >
    <WebGLBoundary>
      <Canvas
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        camera={{ position: [0, 0, 7.1], fov: 32 }}
        style={{ width: "100%", height: "100%", pointerEvents: "none" }}
      >
        <ambientLight intensity={0.9} color="#fff6e6" />
        <directionalLight position={[3.5, 4.5, 5]} intensity={2.4} color="#fff0d4" />
        <directionalLight position={[-4, 2.5, -3]} intensity={2.4} color="#f3d9a4" />
        <pointLight position={[-2.5, -1, 4]} intensity={15} distance={12} color="#b9c6ff" />
        <Bust mx={mx} my={my} />
      </Canvas>
    </WebGLBoundary>
  </div>
);

export default Avatar3D;
