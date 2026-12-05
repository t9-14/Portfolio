"use client";

import { Line } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef, type RefObject } from "react";
import { EllipseCurve, Group, MathUtils, Vector3 } from "three";

type Pointer = RefObject<{ x: number; y: number }>;

function Sculpture({ pointer }: { pointer: Pointer }) {
  const rig = useRef<Group>(null);
  const knot = useRef<Group>(null);
  const accents = useRef<Group>(null);
  const seconds = useRef(0);
  const orbit = useMemo(
    () => new EllipseCurve(0, 0, 2.65, 1.28).getPoints(110).map(({ x, y }) => new Vector3(x, y, 0)),
    [],
  );

  useFrame((_, delta) => {
    if (!rig.current || !knot.current || !accents.current) return;
    seconds.current += Math.min(delta, 0.04);
    const time = seconds.current;
    rig.current.rotation.x = MathUtils.damp(rig.current.rotation.x, -pointer.current.y * 0.24, 4, delta);
    rig.current.rotation.y = MathUtils.damp(rig.current.rotation.y, pointer.current.x * 0.28, 4, delta);
    knot.current.rotation.y = -0.35 + Math.sin(time * 0.31) * 0.23;
    knot.current.rotation.z = -0.34 + time * 0.055;
    knot.current.position.y = Math.sin(time * 0.85) * 0.13;
    accents.current.rotation.z = time * -0.07;
  });

  return (
    <>
      <ambientLight intensity={1.2} />
      <directionalLight position={[-3, 5, 6]} color="#ffe3cd" intensity={3.1} />
      <directionalLight position={[3, -3, -2]} color="#ff744d" intensity={2.4} />
      <group ref={rig}>
        <group rotation={[0.14, 0.15, -0.47]}>
          <Line points={orbit} color="#b88068" transparent opacity={0.49} lineWidth={1} />
        </group>
        <group rotation={[0.53, 0.5, 0.42]} scale={0.94}>
          <Line points={orbit} color="#9c8c7e" transparent opacity={0.38} lineWidth={1} dashed dashSize={0.05} gapSize={0.075} />
        </group>
        <group ref={knot} rotation={[0.46, -0.35, -0.34]}>
          <mesh>
            <torusKnotGeometry args={[1.21, 0.27, 168, 22, 2, 3]} />
            <meshStandardMaterial color="#a14c37" metalness={0.53} roughness={0.42} />
          </mesh>
          <mesh scale={1.008}>
            <torusKnotGeometry args={[1.21, 0.27, 96, 14, 2, 3]} />
            <meshBasicMaterial color="#ffc29e" wireframe transparent opacity={0.31} />
          </mesh>
        </group>
        <group ref={accents}>
          <mesh position={[-2.19, -1.05, 0.5]} rotation={[0.52, 0.4, 0.45]}>
            <octahedronGeometry args={[0.28, 0]} />
            <meshStandardMaterial color="#ffc39e" metalness={0.25} roughness={0.52} flatShading />
          </mesh>
          <mesh position={[2.13, 1.22, -0.2]} rotation={[0.34, 0.64, 0.5]}>
            <icosahedronGeometry args={[0.25, 0]} />
            <meshBasicMaterial color="#f2c1a6" wireframe />
          </mesh>
          <mesh position={[2.3, -0.8, 0.31]}>
            <sphereGeometry args={[0.055, 12, 8]} />
            <meshBasicMaterial color="#ff9a72" />
          </mesh>
        </group>
      </group>
    </>
  );
}

export default function OrbitScene({ pointer, running, onReady }: { pointer: Pointer; running: boolean; onReady: () => void }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 8.4], fov: 39 }}
      dpr={[1, 1.55]}
      frameloop={running ? "always" : "demand"}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      onCreated={onReady}
    >
      <Sculpture pointer={pointer} />
    </Canvas>
  );
}
