"use client";

import { useEffect, useMemo, useRef } from "react";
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

function createSoftCircleTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const half = size / 2;
  const gradient = ctx.createRadialGradient(half, half, 0, half, half, half);
  gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
  gradient.addColorStop(0.28, "rgba(255, 255, 255, 0.85)");
  gradient.addColorStop(0.6, "rgba(255, 255, 255, 0.22)");
  gradient.addColorStop(1, "rgba(255, 255, 255, 0)");

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function createParticleField(count: number): {
  positions: Float32Array;
  colors: Float32Array;
} {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  const cyan = new THREE.Color("#38bdf8");
  const indigo = new THREE.Color("#818cf8");
  const gold = new THREE.Color("#f59e0b");

  let seed = 4219;
  const nextRand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < count; i++) {
    const spreadX = (nextRand() - 0.5) * 18;
    const spreadY = (nextRand() - 0.5) * 11;
    const spreadZ = -1.5 - nextRand() * 9.5;

    positions[i * 3] = spreadX;
    positions[i * 3 + 1] = spreadY;
    positions[i * 3 + 2] = spreadZ;

    const pick = nextRand();
    const c = pick < 0.54 ? cyan : pick < 0.86 ? indigo : gold;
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
  const heroGroupRef = useRef<THREE.Group>(null);
  const knotRef = useRef<THREE.Mesh>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);
  const shellWireRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);

  const strataGroupRef = useRef<THREE.Group>(null);
  const strataMeshRef = useRef<THREE.Mesh>(null);
  const strataMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const strataSecondaryMatRef = useRef<THREE.MeshBasicMaterial>(null);

  const particlesRef = useRef<THREE.Points>(null);
  const particlesMatRef = useRef<THREE.PointsMaterial>(null);

  const knotMatRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const coreMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const wireMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const ringAMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const ringBMatRef = useRef<THREE.MeshBasicMaterial>(null);

  const { camera, size } = useThree();

  const particleTexture = useMemo(() => createSoftCircleTexture(), []);
  useEffect(() => {
    return () => {
      particleTexture?.dispose();
    };
  }, [particleTexture]);

  const { positions, colors } = useMemo(
    () => createParticleField(quality.particleCount),
    [quality.particleCount]
  );

  // Build reusable reservoir strata plane geometry
  const strataSegments = quality.tier === "full" ? 42 : 24;
  const strataGeometry = useMemo(() => {
    const geom = new THREE.PlaneGeometry(24, 15, strataSegments, strataSegments);
    return geom;
  }, [strataSegments]);

  useEffect(() => {
    return () => {
      strataGeometry.dispose();
    };
  }, [strataGeometry]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const scroll = scrollProgressRef.current;
    const isWide = size.width >= 900;
    const isMobile = size.width < 768;
    const damp = Math.min(1, delta * 4);

    // Phase 1: Hero 3D Sculpture — vivid in Hero, smoothly glides away & fades out past scroll 0.24
    const heroVisibility = THREE.MathUtils.clamp(1 - scroll * 4.4, 0, 1);
    const sideSign = isRtl ? -1 : 1;
    const baseOffsetX = isWide ? 2.55 * sideSign : 0;

    if (heroGroupRef.current) {
      const targetX = baseOffsetX + (1 - heroVisibility) * 1.4 * sideSign;
      const targetY =
        (isMobile ? 1.55 : 0.08) + (1 - heroVisibility) * (isMobile ? 1.4 : 2.1);
      const targetZ = (isMobile ? -2.2 : -0.35) - (1 - heroVisibility) * 2.2;
      const baseScale = isMobile ? 0.56 : 0.96;
      const targetScale = baseScale * (0.65 + 0.35 * heroVisibility);

      heroGroupRef.current.position.x = THREE.MathUtils.lerp(
        heroGroupRef.current.position.x,
        targetX,
        damp
      );
      heroGroupRef.current.position.y = THREE.MathUtils.lerp(
        heroGroupRef.current.position.y,
        targetY,
        damp
      );
      heroGroupRef.current.position.z = THREE.MathUtils.lerp(
        heroGroupRef.current.position.z,
        targetZ,
        damp
      );
      const s = THREE.MathUtils.lerp(
        heroGroupRef.current.scale.x,
        targetScale,
        damp
      );
      heroGroupRef.current.scale.setScalar(s);
      heroGroupRef.current.visible = heroVisibility > 0.01;
    }

    if (knotMatRef.current) {
      knotMatRef.current.opacity = heroVisibility * 0.96;
    }
    if (coreMatRef.current) {
      coreMatRef.current.opacity = heroVisibility * 0.9;
    }
    if (wireMatRef.current) {
      wireMatRef.current.opacity = heroVisibility * 0.22;
    }
    if (ringAMatRef.current) {
      ringAMatRef.current.opacity = heroVisibility * 0.52;
    }
    if (ringBMatRef.current) {
      ringBMatRef.current.opacity = heroVisibility * 0.38;
    }

    if (knotRef.current) {
      knotRef.current.rotation.y = t * 0.24;
      knotRef.current.rotation.x = t * 0.14;
    }
    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y = -t * 0.3;
      innerCoreRef.current.rotation.z = t * 0.18;
    }
    if (shellWireRef.current) {
      shellWireRef.current.rotation.y = -t * 0.12;
      shellWireRef.current.rotation.x = t * 0.08;
    }
    if (ringARef.current) {
      ringARef.current.rotation.x = Math.PI * 0.38;
      ringARef.current.rotation.z = t * 0.22;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.y = Math.PI * 0.28 - t * 0.18;
      ringBRef.current.rotation.x = -Math.PI * 0.3;
    }

    // Phase 2: Subtle 3D Reservoir Strata Wave — fades in on scroll, softens gently in Contact
    const strataFadeIn = THREE.MathUtils.smoothstep(scroll, 0.08, 0.28);
    const contactSoften = 1 - THREE.MathUtils.smoothstep(scroll, 0.78, 0.98) * 0.55;
    const strataIntensity = strataFadeIn * contactSoften;

    if (strataMatRef.current) {
      strataMatRef.current.opacity =
        (isMobile ? 0.08 : 0.14) * strataIntensity;
    }
    if (strataSecondaryMatRef.current) {
      strataSecondaryMatRef.current.opacity =
        (isMobile ? 0.04 : 0.075) * strataIntensity;
    }

    if (strataGroupRef.current) {
      strataGroupRef.current.visible = strataIntensity > 0.005;
      strataGroupRef.current.position.y = -2.35 + Math.sin(scroll * Math.PI) * 0.25;
      strataGroupRef.current.rotation.z = (scroll - 0.5) * 0.16;
    }

    // Animate organic reservoir strata contours
    if (strataIntensity > 0.005) {
      const posAttr = strataGeometry.attributes.position as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < posAttr.count; i++) {
        const x = arr[i * 3];
        const y = arr[i * 3 + 1];
        const wave =
          Math.sin(x * 0.38 + t * 0.45) * 0.42 +
          Math.cos(y * 0.46 + t * 0.35 + scroll * 3.2) * 0.36 +
          Math.sin((x + y) * 0.22 - t * 0.25) * 0.24;
        arr[i * 3 + 2] = wave;
      }
      posAttr.needsUpdate = true;
    }

    // Soft circular particle drift — dimmer in lower sections so forms/copy stay ultra-clean
    if (particlesRef.current) {
      particlesRef.current.rotation.y = t * 0.018 + scroll * 0.28;
      particlesRef.current.rotation.x = scroll * 0.12;
    }
    if (particlesMatRef.current) {
      const particleOpacity = (isMobile ? 0.42 : 0.62) * (1 - scroll * 0.38);
      particlesMatRef.current.opacity = particleOpacity;
    }

    // Gentle pointer parallax on desktop
    const px = quality.enableMouseParallax ? pointerRef.current.x * 0.45 : 0;
    const py = quality.enableMouseParallax ? pointerRef.current.y * 0.3 : 0;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, px, damp);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, py, damp);
    camera.lookAt(0, 0, -1.2);
  });

  return (
    <>
      <color attach="background" args={["#050811"]} />
      <fog attach="fog" args={["#050811", 7, 19]} />

      <ambientLight intensity={0.45} />
      <directionalLight position={[5, 6, 4]} intensity={1.35} color="#bae6fd" />
      <pointLight position={[4, 2, 4]} intensity={26} color="#22d3ee" />
      <pointLight position={[-5, -2, 3]} intensity={20} color="#6366f1" />
      <pointLight position={[1, 4, -2]} intensity={16} color="#f59e0b" />

      {/* Phase 1: Sleek Hero 3D Sculpture (glides & fades away on scroll) */}
      <group ref={heroGroupRef}>
        <Float speed={1.3} rotationIntensity={0.2} floatIntensity={0.35}>
          {/* Sculptural iridescent metallic torus knot */}
          <mesh ref={knotRef} scale={0.92}>
            <torusKnotGeometry
              args={[
                1.05,
                0.28,
                quality.tier === "full" ? 140 : 72,
                quality.tier === "full" ? 28 : 16,
                2,
                3,
              ]}
            />
            <meshPhysicalMaterial
              ref={knotMatRef}
              color="#0b1d38"
              emissive="#0e7490"
              emissiveIntensity={0.26}
              metalness={0.86}
              roughness={0.18}
              clearcoat={1}
              clearcoatRoughness={0.14}
              transparent
              opacity={0.96}
            />
          </mesh>

          {/* Subtle luminous inner geometric nucleus */}
          <mesh ref={innerCoreRef} scale={0.52}>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
              ref={coreMatRef}
              color="#f59e0b"
              emissive="#d97706"
              emissiveIntensity={0.75}
              metalness={0.6}
              roughness={0.2}
              transparent
              opacity={0.9}
            />
          </mesh>

          {/* Delicate geodesic wireframe halo */}
          <mesh ref={shellWireRef} scale={2.02}>
            <icosahedronGeometry args={[1, 1]} />
            <meshBasicMaterial
              ref={wireMatRef}
              color="#38bdf8"
              wireframe
              transparent
              opacity={0.22}
            />
          </mesh>

          {/* Ultra-fine Cyan & Gold orbital arcs */}
          <mesh ref={ringARef}>
            <torusGeometry args={[2.38, 0.012, 16, quality.ringSegments]} />
            <meshBasicMaterial
              ref={ringAMatRef}
              color="#22d3ee"
              transparent
              opacity={0.52}
            />
          </mesh>
          <mesh ref={ringBRef}>
            <torusGeometry args={[2.76, 0.009, 16, quality.ringSegments]} />
            <meshBasicMaterial
              ref={ringBMatRef}
              color="#f59e0b"
              transparent
              opacity={0.38}
            />
          </mesh>
        </Float>
      </group>

      {/* Phase 2: Subtle 3D Reservoir Strata Wave Mesh (appears on scroll) */}
      <group
        ref={strataGroupRef}
        position={[0, -2.35, -3.6]}
        rotation={[-Math.PI * 0.4, 0, 0]}
        visible={false}
      >
        <mesh ref={strataMeshRef} geometry={strataGeometry}>
          <meshBasicMaterial
            ref={strataMatRef}
            color="#22d3ee"
            wireframe
            transparent
            opacity={0}
          />
        </mesh>
        <mesh
          geometry={strataGeometry}
          position={[0, 0, -0.55]}
          scale={[1.04, 1.04, 1]}
        >
          <meshBasicMaterial
            ref={strataSecondaryMatRef}
            color="#f59e0b"
            wireframe
            transparent
            opacity={0}
          />
        </mesh>
      </group>

      {/* Soft Circular Luminous Particle Field (zero square pixels) */}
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
            ref={particlesMatRef}
            map={particleTexture ?? undefined}
            size={0.11}
            vertexColors
            transparent
            opacity={0.6}
            alphaTest={0.01}
            sizeAttenuation
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </points>
      )}
    </>
  );
}
