"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";
import type { StageQualityConfig } from "@/lib/quality-tier";

interface GeometricCoreSceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  quality: StageQualityConfig;
  isRtl: boolean;
}

function createParticleField(count: number): {
  positions: Float32Array;
  colors: Float32Array;
} {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  const cyan = new THREE.Color("#22d3ee");
  const indigo = new THREE.Color("#818cf8");
  const gold = new THREE.Color("#fbbf24");

  let seed = 4219;
  const nextRand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < count; i++) {
    const radius = 2.8 + nextRand() * 8.8;
    const theta = nextRand() * Math.PI * 2;
    const phi = Math.acos(2 * nextRand() - 1);

    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.72;
    positions[i * 3 + 2] = radius * Math.cos(phi) - 1.2;

    const pick = nextRand();
    const c = pick < 0.52 ? cyan : pick < 0.84 ? indigo : gold;
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }

  return { positions, colors };
}

export function GeometricCoreScene({
  scrollProgressRef,
  pointerRef,
  quality,
  isRtl,
}: GeometricCoreSceneProps) {
  const rigRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const ringCRef = useRef<THREE.Mesh>(null);
  const satellitesRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const { camera, size } = useThree();

  const { positions, colors } = useMemo(
    () => createParticleField(quality.particleCount),
    [quality.particleCount]
  );

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const scroll = scrollProgressRef.current;
    const isWide = size.width >= 900;
    const isMobile = size.width < 768;

    // On desktop place the 3D core opposite Hero copy; on mobile scale it down & tuck gently higher so it frames cleanly
    const sideSign = isRtl ? -1 : 1;
    const baseOffsetX = isWide ? 2.45 * sideSign : 0;
    const targetX = baseOffsetX * Math.cos(scroll * Math.PI * 1.5);
    const targetY = isMobile ? 1.55 - scroll * 0.4 : 0.15 - scroll * 0.65;
    const targetZ = isMobile ? -1.9 : -0.35 - Math.sin(scroll * Math.PI) * 0.9;
    const targetScale = isMobile ? 0.64 : 1;

    const damp = Math.min(1, delta * 3.8);

    if (rigRef.current) {
      rigRef.current.position.x = THREE.MathUtils.lerp(
        rigRef.current.position.x,
        targetX,
        damp
      );
      rigRef.current.position.y = THREE.MathUtils.lerp(
        rigRef.current.position.y,
        targetY,
        damp
      );
      rigRef.current.position.z = THREE.MathUtils.lerp(
        rigRef.current.position.z,
        targetZ,
        damp
      );
      const nextScale = THREE.MathUtils.lerp(
        rigRef.current.scale.x,
        targetScale,
        damp
      );
      rigRef.current.scale.setScalar(nextScale);
    }

    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.28 + scroll * Math.PI * 2.4;
      coreRef.current.rotation.x = t * 0.15 + scroll * Math.PI * 0.95;
    }

    if (wireRef.current) {
      wireRef.current.rotation.y = -t * 0.2 + scroll * Math.PI * 1.8;
      wireRef.current.rotation.z = t * 0.1;
    }

    if (ringARef.current) {
      ringARef.current.rotation.x = Math.PI * 0.36 + scroll * 1.5;
      ringARef.current.rotation.z = t * 0.32;
    }

    if (ringBRef.current) {
      ringBRef.current.rotation.y = Math.PI * 0.25 - t * 0.26;
      ringBRef.current.rotation.x = -Math.PI * 0.28 + scroll * 1.15;
    }

    if (ringCRef.current) {
      ringCRef.current.rotation.y = t * 0.18 + scroll * 1.3;
      ringCRef.current.rotation.z = Math.PI * 0.42;
    }

    if (satellitesRef.current) {
      satellitesRef.current.rotation.y = t * 0.42;
      satellitesRef.current.rotation.x = Math.sin(t * 0.25) * 0.35;
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y = t * 0.032 + scroll * 0.6;
      particlesRef.current.rotation.x = scroll * 0.25;
    }

    const px = quality.enableMouseParallax ? pointerRef.current.x * 0.65 : 0;
    const py = quality.enableMouseParallax ? pointerRef.current.y * 0.42 : 0;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, px, damp);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, py, damp);
    camera.lookAt(0, 0, -0.5);
  });

  return (
    <>
      <color attach="background" args={["#060913"]} />
      <fog attach="fog" args={["#060913", 7, 19]} />

      <ambientLight intensity={0.75} />
      <directionalLight position={[4, 6, 5]} intensity={1.8} color="#e0f2fe" />
      <pointLight position={[5, 3, 4]} intensity={42} color="#22d3ee" />
      <pointLight position={[-5, -3, 3]} intensity={32} color="#818cf8" />
      <pointLight position={[0, 4, -2]} intensity={24} color="#fbbf24" />

      {/* Central Interactive Geometric Core */}
      <group ref={rigRef}>
        <Float speed={1.5} rotationIntensity={0.28} floatIntensity={0.45}>
          {/* Inner faceted obsidian-cyan metallic core */}
          <mesh ref={coreRef} scale={1.32}>
            <icosahedronGeometry args={[1, quality.coreDetail]} />
            <meshStandardMaterial
              color="#0f2544"
              emissive="#0891b2"
              emissiveIntensity={0.55}
              metalness={0.78}
              roughness={0.18}
              flatShading
            />
          </mesh>

          {/* Outer luminous wireframe lattice */}
          <mesh ref={wireRef} scale={1.68}>
            <icosahedronGeometry args={[1, 1]} />
            <meshBasicMaterial
              color="#38bdf8"
              wireframe
              transparent
              opacity={0.48}
            />
          </mesh>

          {/* Primary Cyan Orbital Ring */}
          <mesh ref={ringARef}>
            <torusGeometry args={[2.25, 0.024, 16, quality.ringSegments]} />
            <meshBasicMaterial color="#22d3ee" transparent opacity={0.72} />
          </mesh>

          {/* Secondary Gold Accent Ring */}
          <mesh ref={ringBRef}>
            <torusGeometry args={[2.7, 0.018, 16, quality.ringSegments]} />
            <meshBasicMaterial color="#fbbf24" transparent opacity={0.55} />
          </mesh>

          {/* Outer Indigo Ring */}
          <mesh ref={ringCRef}>
            <torusGeometry args={[3.1, 0.012, 16, quality.ringSegments]} />
            <meshBasicMaterial color="#818cf8" transparent opacity={0.42} />
          </mesh>

          {/* Orbiting energy/data satellite nodes */}
          <group ref={satellitesRef}>
            <mesh position={[2.25, 0.35, 0]}>
              <sphereGeometry args={[0.09, 16, 16]} />
              <meshBasicMaterial color="#22d3ee" />
            </mesh>
            <mesh position={[-2.5, -0.5, 0.8]}>
              <sphereGeometry args={[0.075, 16, 16]} />
              <meshBasicMaterial color="#fbbf24" />
            </mesh>
            <mesh position={[0.4, 2.2, -0.9]}>
              <sphereGeometry args={[0.07, 16, 16]} />
              <meshBasicMaterial color="#818cf8" />
            </mesh>
          </group>
        </Float>
      </group>

      {/* Neural / Reservoir Particle Field */}
      {quality.particleCount > 0 && (
        <points ref={particlesRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[positions, 3]}
            />
            <bufferAttribute attach="attributes-color" args={[colors, 3]} />
          </bufferGeometry>
          <pointsMaterial
            size={0.068}
            vertexColors
            transparent
            opacity={0.9}
            sizeAttenuation
            depthWrite={false}
          />
        </points>
      )}
    </>
  );
}
