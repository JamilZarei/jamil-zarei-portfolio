export type QualityTier = "full" | "reduced" | "static";

export interface QualitySignals {
  prefersReducedMotion: boolean;
  webglSupported: boolean;
  viewportWidth: number;
  hardwareConcurrency?: number;
}

export interface StageQualityConfig {
  tier: QualityTier;
  particleCount: number;
  dpr: [number, number];
  coreDetail: number;
  ringSegments: number;
  enableMouseParallax: boolean;
}

export function resolveQualityTier(signals: QualitySignals): QualityTier {
  if (signals.prefersReducedMotion || !signals.webglSupported) {
    return "static";
  }

  const isSmallScreen = signals.viewportWidth < 768;
  const isLowCoreDevice =
    typeof signals.hardwareConcurrency === "number" &&
    signals.hardwareConcurrency > 0 &&
    signals.hardwareConcurrency <= 4;

  if (isSmallScreen || isLowCoreDevice) {
    return "reduced";
  }

  return "full";
}

export function getStageQualityConfig(tier: QualityTier): StageQualityConfig {
  switch (tier) {
    case "full":
      return {
        tier,
        particleCount: 1600,
        dpr: [1, 2],
        coreDetail: 2,
        ringSegments: 96,
        enableMouseParallax: true,
      };
    case "reduced":
      return {
        tier,
        particleCount: 550,
        dpr: [1, 1.25],
        coreDetail: 1,
        ringSegments: 48,
        enableMouseParallax: false,
      };
    case "static":
      return {
        tier,
        particleCount: 0,
        dpr: [1, 1],
        coreDetail: 0,
        ringSegments: 0,
        enableMouseParallax: false,
      };
  }
}

export function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}
