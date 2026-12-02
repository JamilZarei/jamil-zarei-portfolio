"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import {
  detectWebGLSupport,
  getStageQualityConfig,
  resolveQualityTier,
  type QualityTier,
} from "@/lib/quality-tier";
import { GeometricCoreScene } from "./GeometricCoreScene";
import type { Locale } from "@/lib/locale";

export function StageCanvas({ locale }: { locale: Locale }) {
  const [tier, setTier] = useState<QualityTier>("static");
  const scrollProgressRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const updateTier = () => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const webglSupported = detectWebGLSupport();
      const nextTier = resolveQualityTier({
        prefersReducedMotion,
        webglSupported,
        viewportWidth: window.innerWidth,
        hardwareConcurrency: navigator.hardwareConcurrency,
      });
      setTier(nextTier);
    };

    updateTier();
    window.addEventListener("resize", updateTier);
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    motionQuery.addEventListener("change", updateTier);

    return () => {
      window.removeEventListener("resize", updateTier);
      motionQuery.removeEventListener("change", updateTier);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      scrollProgressRef.current =
        maxScroll > 0
          ? Math.min(1, Math.max(0, window.scrollY / maxScroll))
          : 0;
    };

    const handlePointerMove = (event: PointerEvent) => {
      pointerRef.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((event.clientY / window.innerHeight) * 2 - 1);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  const quality = useMemo(() => getStageQualityConfig(tier), [tier]);

  return (
    <div
      aria-hidden="true"
      data-quality-tier={tier}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#060913]"
    >
      {tier === "static" ? (
        <div className="h-full w-full bg-[radial-gradient(circle_at_72%_28%,rgba(34,211,238,0.22),transparent_42%),radial-gradient(circle_at_25%_75%,rgba(99,102,241,0.20),transparent_45%),radial-gradient(circle_at_55%_50%,rgba(245,158,11,0.08),transparent_55%)]" />
      ) : (
        <Canvas
          className="h-full w-full"
          style={{ width: "100%", height: "100%" }}
          dpr={quality.dpr}
          camera={{ position: [0, 0, 6.4], fov: 46 }}
          gl={{
            antialias: tier === "full",
            alpha: false,
            powerPreference: "high-performance",
          }}
        >
          <GeometricCoreScene
            scrollProgressRef={scrollProgressRef}
            pointerRef={pointerRef}
            quality={quality}
            isRtl={locale === "fa"}
          />
        </Canvas>
      )}

      {/* Subtle vignette so foreground text stays readable without hiding the 3D scene */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#060913]/20 via-transparent to-[#060913]/65" />
    </div>
  );
}
