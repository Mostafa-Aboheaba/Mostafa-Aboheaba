"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Component, useRef, type ReactNode } from "react";
import type { Group } from "three";

type RingProps = {
  radius: number;
  color: string;
  speed: number;
  tilt: [number, number, number];
  reducedMotion: boolean;
};

const Ring = ({ radius, color, speed, tilt, reducedMotion }: RingProps) => {
  const groupRef = useRef<Group>(null);

  useFrame((_, delta) => {
    if (reducedMotion || !groupRef.current) return;
    groupRef.current.rotation.z += delta * speed;
  });

  return (
    <group ref={groupRef} rotation={tilt}>
      <mesh>
        <torusGeometry args={[radius, 0.018, 20, 160]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.18}
          metalness={0.86}
          roughness={0.28}
        />
      </mesh>
    </group>
  );
};

type RigProps = {
  reducedMotion: boolean;
};

const Rig = ({ reducedMotion }: RigProps) => {
  const groupRef = useRef<Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const targetX = reducedMotion ? 0.2 : state.pointer.y * 0.16;
    const targetY = reducedMotion ? -0.2 : state.pointer.x * 0.24;
    groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.05;
    groupRef.current.rotation.y += (targetY - groupRef.current.rotation.y) * 0.05;
  });

  return (
    <group ref={groupRef}>
      <Ring
        radius={1.55}
        color="#c4784a"
        speed={0.15}
        tilt={[1.15, 0.15, 0.1]}
        reducedMotion={reducedMotion}
      />
      <Ring
        radius={1.86}
        color="#e4b07a"
        speed={-0.09}
        tilt={[0.35, 1.05, 0.25]}
        reducedMotion={reducedMotion}
      />
      <Ring
        radius={2.18}
        color="#8ea0ab"
        speed={0.06}
        tilt={[1.7, 0.45, 0.15]}
        reducedMotion={reducedMotion}
      />
    </group>
  );
};

type BoundaryProps = {
  children: ReactNode;
};

type BoundaryState = {
  failed: boolean;
};

class SceneBoundary extends Component<BoundaryProps, BoundaryState> {
  state: BoundaryState = { failed: false };

  static getDerivedStateFromError(): BoundaryState {
    return { failed: true };
  }

  render() {
    if (this.state.failed) return null;
    return this.props.children;
  }
}

type HeroSceneProps = {
  reducedMotion: boolean;
};

export const HeroScene = ({ reducedMotion }: HeroSceneProps) => {
  return (
    <SceneBoundary>
      <Canvas
        camera={{ position: [0, 0, 6.2], fov: 32 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
        frameloop={reducedMotion ? "demand" : "always"}
        style={{ width: "100%", height: "100%" }}
      >
        <ambientLight intensity={0.55} />
        <directionalLight position={[3.2, 2.4, 4]} intensity={1.7} color="#fff1dd" />
        <directionalLight position={[-3.4, -1.4, 2]} intensity={0.45} color="#9eb4c4" />
        <Rig reducedMotion={reducedMotion} />
      </Canvas>
    </SceneBoundary>
  );
};
