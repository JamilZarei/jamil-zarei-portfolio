"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { StageQualityConfig } from "@/lib/quality-tier";

interface GeometricCoreSceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  quality: StageQualityConfig;
  isRtl: boolean;
}

/* -------------------------------------------------------------------------- */
/* 1. CINEMATIC SILK AURORA RIBBON SHADER (True Folds + Specular + Cursor)    */
/* -------------------------------------------------------------------------- */
const SILK_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uOffset;
  uniform float uSpeed;
  uniform float uScroll;
  uniform vec2 uPointer;

  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vViewDir;
  varying float vWave;
  varying float vCursorProximity;

  float silkHeight(vec2 p, float t, float off, vec2 ptr) {
    float w1 = sin(p.x * 0.42 + t * 0.52 + off) * 0.72;
    float w2 = cos(p.x * 0.78 - t * 0.36 + p.y * 0.55 + off * 1.35) * 0.42;
    float w3 = sin((p.x * 0.28 + p.y * 0.85) + t * 0.28 + off * 0.7) * 0.32;

    // Tactile ripple lift near the visitor's cursor
    vec2 ptrWorld = vec2(ptr.x * 6.5, ptr.y * 3.4);
    float dist = length(p - ptrWorld);
    float ripple = sin(dist * 1.8 - t * 2.4) * exp(-dist * 0.38) * 0.48;
    float lift = exp(-dist * 0.28) * 0.36;

    return w1 + w2 + w3 + ripple + lift;
  }

  void main() {
    vUv = uv;
    float t = uTime * uSpeed;
    vec3 pos = position;

    // Gentle longitudinal drape curve
    float drape = sin(pos.x * 0.24 + t * 0.32 + uOffset + uScroll * 1.4) * 0.55;
    pos.y += drape;

    float h = silkHeight(pos.xy, t, uOffset, uPointer);
    pos.z += h;
    vWave = h;

    // Analytical finite-difference normal for realistic glowing silk folds
    float eps = 0.08;
    float hx = silkHeight(pos.xy + vec2(eps, 0.0), t, uOffset, uPointer);
    float hy = silkHeight(pos.xy + vec2(0.0, eps), t, uOffset, uPointer);
    vec3 localN = normalize(vec3(-(hx - h) / eps, -(hy - h) / eps, 1.0));

    vec2 ptrWorld = vec2(uPointer.x * 6.5, uPointer.y * 3.4);
    float dist = length(pos.xy - ptrWorld);
    vCursorProximity = exp(-dist * 0.34);

    vec4 worldPos = modelMatrix * vec4(pos, 1.0);
    vNormalW = normalize(mat3(modelMatrix) * localN);
    vViewDir = normalize(cameraPosition - worldPos.xyz);

    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const SILK_FRAG = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorHighlight;
  uniform float uOpacity;
  uniform float uScroll;

  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vViewDir;
  varying float vWave;
  varying float vCursorProximity;

  void main() {
    vec3 N = normalize(vNormalW);
    vec3 V = normalize(vViewDir);
    // Double-sided silk normal alignment
    if (!gl_FrontFacing) N = -N;

    float ndotv = clamp(dot(N, V), 0.0, 1.0);
    // Luminous backlit silk fold sheen (Fresnel edge glow)
    float foldSheen = pow(1.0 - ndotv, 2.15);

    // Directional gliding specular across silk ridges
    vec3 lightDir = normalize(vec3(0.45, 0.72, 0.65));
    vec3 halfVec = normalize(lightDir + V);
    float spec = pow(max(dot(N, halfVec), 0.0), 18.0);

    // Subtle organic silk micro-fibers
    float fibers = 0.78 + 0.22 * sin(vUv.y * 62.0 + vWave * 3.8);

    // Feathered soft ribbon edges
    float edgeV = sin(vUv.y * 3.14159265);
    float edgeH = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x);
    float mask = pow(edgeV, 1.75) * edgeH;

    // Color choreography subtly warms slightly as visitor scrolls down
    float gradMix = clamp(vUv.x * 0.72 + vWave * 0.28 + 0.18, 0.0, 1.0);
    vec3 baseCol = mix(uColorA, uColorB, gradMix);
    vec3 warmGold = vec3(0.98, 0.75, 0.24);
    baseCol = mix(baseCol, warmGold, uScroll * 0.14 * smoothstep(0.35, 0.9, vUv.x));

    // Combine deep velvet body + bright fold sheen + specular + cursor radiance
    vec3 color = baseCol * (0.48 + foldSheen * 1.15);
    color += uColorHighlight * spec * 0.65;
    color += mix(uColorHighlight, warmGold, 0.35) * vCursorProximity * 0.55;

    float alpha = mask * fibers * (0.42 + foldSheen * 0.68 + vCursorProximity * 0.28) * uOpacity;
    gl_FragColor = vec4(color, clamp(alpha, 0.0, 0.92));
  }
`;

/* -------------------------------------------------------------------------- */
/* 2. GPU FLOWING SILK DUST SHADER (Particles Riding the Wave Stream)         */
/* -------------------------------------------------------------------------- */
const DUST_VERT = /* glsl */ `
  attribute vec3 aColor;
  attribute float aPhase;
  attribute float aSize;

  uniform float uTime;
  uniform float uScroll;
  uniform float uPixelRatio;
  uniform vec2 uPointer;

  varying vec3 vColor;
  varying float vTwinkle;

  void main() {
    vColor = aColor;
    vec3 pos = position;

    // Drift horizontally along the silk current and wrap seamlessly
    float driftX = mod(pos.x + uTime * (0.18 + aPhase * 0.08) + 10.5, 21.0) - 10.5;
    pos.x = driftX;

    // Ride the same gentle sinusoidal current as the silk ribbons
    pos.y += sin(pos.x * 0.34 + uTime * 0.42 + aPhase * 6.2831) * 0.58;
    pos.z += cos(pos.x * 0.46 - uTime * 0.32 + aPhase * 4.2) * 0.45;

    // Subtle pointer pull
    vec2 ptrWorld = vec2(uPointer.x * 6.0, uPointer.y * 3.2);
    float dist = length(pos.xy - ptrWorld);
    pos.z += exp(-dist * 0.36) * 0.45;

    vTwinkle = 0.55 + 0.45 * sin(uTime * 1.4 + aPhase * 24.0);

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = aSize * uPixelRatio * (10.5 / max(1.0, -mvPos.z));
  }
`;

const DUST_FRAG = /* glsl */ `
  uniform float uOpacity;
  varying vec3 vColor;
  varying float vTwinkle;

  void main() {
    // Crisp soft circular bokeh falloff (zero square pixels)
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float glow = smoothstep(0.5, 0.04, d);
    float core = smoothstep(0.24, 0.0, d);

    vec3 col = vColor + vec3(0.35) * core;
    gl_FragColor = vec4(col, glow * vTwinkle * uOpacity);
  }
`;

function createFlowingDustBuffers(count: number) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const phases = new Float32Array(count);
  const sizes = new Float32Array(count);

  const cyan = new THREE.Color("#38bdf8");
  const brightCyan = new THREE.Color("#67e8f9");
  const indigo = new THREE.Color("#818cf8");
  const gold = new THREE.Color("#fbbf24");

  let seed = 8317;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < count; i++) {
    positions[i * 3] = (rand() - 0.5) * 21;
    // Concentrate particles along the central silk band for cohesive flow
    const band = (rand() - 0.5) + (rand() - 0.5);
    positions[i * 3 + 1] = band * 3.4;
    positions[i * 3 + 2] = -0.8 - rand() * 4.5;

    phases[i] = rand();
    sizes[i] = 2.6 + rand() * 5.2;

    const pick = rand();
    const c =
      pick < 0.42
        ? cyan
        : pick < 0.65
          ? brightCyan
          : pick < 0.84
            ? indigo
            : gold;
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }

  return { positions, colors, phases, sizes };
}

interface RibbonConfig {
  position: [number, number, number];
  rotation: [number, number, number];
  size: [number, number];
  offset: number;
  speed: number;
  baseOpacity: number;
  colorA: string;
  colorB: string;
  highlight: string;
}

const RIBBONS: RibbonConfig[] = [
  {
    position: [0, 0.35, -1.5],
    rotation: [-0.22, 0.04, -0.14],
    size: [20, 4.6],
    offset: 0.0,
    speed: 0.95,
    baseOpacity: 0.48,
    colorA: "#0284c7",
    colorB: "#6366f1",
    highlight: "#67e8f9",
  },
  {
    position: [0, -0.35, -2.35],
    rotation: [0.14, -0.05, 0.1],
    size: [21, 4.0],
    offset: 1.9,
    speed: 0.82,
    baseOpacity: 0.42,
    colorA: "#22d3ee",
    colorB: "#d97706",
    highlight: "#fde68a",
  },
  {
    position: [0, 0.95, -3.1],
    rotation: [-0.12, 0.06, -0.08],
    size: [19, 4.2],
    offset: 3.7,
    speed: 0.74,
    baseOpacity: 0.34,
    colorA: "#6366f1",
    colorB: "#06b6d4",
    highlight: "#a5f3fc",
  },
  {
    position: [0, -1.05, -3.7],
    rotation: [0.24, -0.04, 0.16],
    size: [22, 3.6],
    offset: 5.2,
    speed: 0.68,
    baseOpacity: 0.28,
    colorA: "#0e7490",
    colorB: "#f59e0b",
    highlight: "#fcd34d",
  },
  {
    position: [0, 0.15, -4.3],
    rotation: [-0.08, 0.03, -0.2],
    size: [22, 5.0],
    offset: 2.8,
    speed: 0.6,
    baseOpacity: 0.22,
    colorA: "#312e81",
    colorB: "#0891b2",
    highlight: "#38bdf8",
  },
];

export function GeometricCoreScene({
  scrollProgressRef,
  pointerRef,
  quality,
  isRtl,
}: GeometricCoreSceneProps) {
  const rigRef = useRef<THREE.Group>(null);
  const { camera, size, gl } = useThree();

  const segX = quality.tier === "full" ? 128 : 64;
  const segY = quality.tier === "full" ? 40 : 20;
  const activeRibbons = quality.tier === "full" ? RIBBONS : RIBBONS.slice(0, 3);

  const ribbonMaterials = useMemo(
    () =>
      activeRibbons.map(
        (cfg) =>
          new THREE.ShaderMaterial({
            vertexShader: SILK_VERT,
            fragmentShader: SILK_FRAG,
            transparent: true,
            depthWrite: false,
            side: THREE.DoubleSide,
            blending: THREE.AdditiveBlending,
            uniforms: {
              uTime: { value: 0 },
              uOffset: { value: cfg.offset },
              uSpeed: { value: cfg.speed },
              uScroll: { value: 0 },
              uPointer: { value: new THREE.Vector2(0, 0) },
              uColorA: { value: new THREE.Color(cfg.colorA) },
              uColorB: { value: new THREE.Color(cfg.colorB) },
              uColorHighlight: { value: new THREE.Color(cfg.highlight) },
              uOpacity: { value: cfg.baseOpacity },
            },
          })
      ),
    [activeRibbons]
  );

  useEffect(
    () => () => ribbonMaterials.forEach((m) => m.dispose()),
    [ribbonMaterials]
  );

  const dustCount = quality.tier === "full" ? 260 : 110;
  const dust = useMemo(() => createFlowingDustBuffers(dustCount), [dustCount]);

  const dustMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: DUST_VERT,
        fragmentShader: DUST_FRAG,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uScroll: { value: 0 },
          uPixelRatio: { value: Math.min(2, gl.getPixelRatio()) },
          uPointer: { value: new THREE.Vector2(0, 0) },
          uOpacity: { value: 0.72 },
        },
      }),
    [gl]
  );

  useEffect(() => () => dustMaterial.dispose(), [dustMaterial]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const scroll = scrollProgressRef.current;
    const isMobile = size.width < 768;
    const damp = Math.min(1, delta * 3.6);

    // Scroll mood choreography: vivid in Hero, calmer in About/Skills, whisper-soft in Projects/Contact
    const moodIntensity =
      1 -
      THREE.MathUtils.smoothstep(scroll, 0.12, 0.55) * 0.34 -
      THREE.MathUtils.smoothstep(scroll, 0.62, 0.96) * 0.28;

    const mirrorX = isRtl ? -1 : 1;

    ribbonMaterials.forEach((mat, i) => {
      mat.uniforms.uTime.value = t;
      mat.uniforms.uScroll.value = scroll;
      mat.uniforms.uOpacity.value =
        activeRibbons[i].baseOpacity * moodIntensity * (isMobile ? 0.85 : 1.0);
      mat.uniforms.uPointer.value.x = THREE.MathUtils.lerp(
        mat.uniforms.uPointer.value.x,
        pointerRef.current.x,
        damp
      );
      mat.uniforms.uPointer.value.y = THREE.MathUtils.lerp(
        mat.uniforms.uPointer.value.y,
        pointerRef.current.y,
        damp
      );
    });

    dustMaterial.uniforms.uTime.value = t;
    dustMaterial.uniforms.uScroll.value = scroll;
    dustMaterial.uniforms.uOpacity.value =
      (isMobile ? 0.5 : 0.75) * moodIntensity;
    dustMaterial.uniforms.uPointer.value.x = THREE.MathUtils.lerp(
      dustMaterial.uniforms.uPointer.value.x,
      pointerRef.current.x,
      damp
    );
    dustMaterial.uniforms.uPointer.value.y = THREE.MathUtils.lerp(
      dustMaterial.uniforms.uPointer.value.y,
      pointerRef.current.y,
      damp
    );

    if (rigRef.current) {
      const targetRotZ = (scroll - 0.15) * 0.18 * mirrorX;
      const targetPosY = -scroll * 0.75;
      rigRef.current.rotation.z = THREE.MathUtils.lerp(
        rigRef.current.rotation.z,
        targetRotZ,
        damp
      );
      rigRef.current.position.y = THREE.MathUtils.lerp(
        rigRef.current.position.y,
        targetPosY,
        damp
      );
    }

    const px = quality.enableMouseParallax ? pointerRef.current.x * 0.45 : 0;
    const py = quality.enableMouseParallax ? pointerRef.current.y * 0.28 : 0;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, px, damp);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, py, damp);
    camera.lookAt(0, 0, -2.2);
  });

  return (
    <>
      <color attach="background" args={["#050811"]} />
      <fog attach="fog" args={["#050811", 8, 22]} />

      <group ref={rigRef}>
        {activeRibbons.map((cfg, idx) => (
          <mesh
            key={cfg.offset}
            material={ribbonMaterials[idx]}
            position={cfg.position}
            rotation={cfg.rotation}
          >
            <planeGeometry args={[cfg.size[0], cfg.size[1], segX, segY]} />
          </mesh>
        ))}

        {/* Flowing luminous dust particles riding the silk current */}
        <points material={dustMaterial}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[dust.positions, 3]}
            />
            <bufferAttribute
              attach="attributes-aColor"
              args={[dust.colors, 3]}
            />
            <bufferAttribute
              attach="attributes-aPhase"
              args={[dust.phases, 1]}
            />
            <bufferAttribute attach="attributes-aSize" args={[dust.sizes, 1]} />
          </bufferGeometry>
        </points>
      </group>
    </>
  );
}
