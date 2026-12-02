import { describe, expect, it } from "vitest";
import {
  DEFAULT_LOCALE,
  getAlternateLocale,
  getDirection,
  isLocale,
} from "@/lib/locale";
import { getStageQualityConfig, resolveQualityTier } from "@/lib/quality-tier";
import { buildMailtoHref, validateContactSubmission } from "@/lib/contact";
import { portfolioContent } from "@/data/portfolio";

describe("Locale helpers", () => {
  it("validates supported locales and returns correct directions", () => {
    expect(isLocale("en")).toBe(true);
    expect(isLocale("fa")).toBe(true);
    expect(isLocale("de")).toBe(false);

    expect(DEFAULT_LOCALE).toBe("fa");
    expect(getDirection("en")).toBe("ltr");
    expect(getDirection("fa")).toBe("rtl");
    expect(getAlternateLocale("en")).toBe("fa");
    expect(getAlternateLocale("fa")).toBe("en");
  });
});

describe("QualityTier resolution", () => {
  it("falls back to static when reduced motion is preferred or WebGL is unavailable", () => {
    expect(
      resolveQualityTier({
        prefersReducedMotion: true,
        webglSupported: true,
        viewportWidth: 1440,
        hardwareConcurrency: 12,
      })
    ).toBe("static");

    expect(
      resolveQualityTier({
        prefersReducedMotion: false,
        webglSupported: false,
        viewportWidth: 1440,
        hardwareConcurrency: 12,
      })
    ).toBe("static");
  });

  it("uses reduced tier on mobile viewports or low-core devices", () => {
    expect(
      resolveQualityTier({
        prefersReducedMotion: false,
        webglSupported: true,
        viewportWidth: 390,
        hardwareConcurrency: 8,
      })
    ).toBe("reduced");

    expect(
      resolveQualityTier({
        prefersReducedMotion: false,
        webglSupported: true,
        viewportWidth: 1280,
        hardwareConcurrency: 4,
      })
    ).toBe("reduced");
  });

  it("uses full tier on capable desktop environments", () => {
    const tier = resolveQualityTier({
      prefersReducedMotion: false,
      webglSupported: true,
      viewportWidth: 1440,
      hardwareConcurrency: 8,
    });
    expect(tier).toBe("full");
    expect(getStageQualityConfig(tier).particleCount).toBeGreaterThan(
      getStageQualityConfig("reduced").particleCount
    );
  });
});

describe("ContactSubmission validation & mailto fallback", () => {
  it("rejects invalid payloads with field-level errors", () => {
    const result = validateContactSubmission({
      name: "J",
      email: "invalid-email",
      message: "Too short",
    });

    expect(result.valid).toBe(false);
    expect(result.errors.name).toBeDefined();
    expect(result.errors.email).toBeDefined();
    expect(result.errors.message).toBeDefined();
  });

  it("sanitizes valid payloads and builds a proper mailto link", () => {
    const result = validateContactSubmission({
      name: "  Sara Ahmadi  ",
      email: "sara@example.com",
      subject: "Senior Role",
      message: "We would love to discuss a production engineering opportunity.",
    });

    expect(result.valid).toBe(true);
    expect(result.sanitized?.name).toBe("Sara Ahmadi");

    const href = buildMailtoHref("jamilzarei@gmail.com", result.sanitized!);
    expect(href).toContain("mailto:jamilzarei@gmail.com?");
    expect(href).toContain("Senior+Role");
  });
});

describe("Portfolio content integrity", () => {
  it("contains complete bilingual data for every project, skill group, and milestone", () => {
    expect(portfolioContent.projects.length).toBeGreaterThanOrEqual(8);
    for (const project of portfolioContent.projects) {
      expect(project.title.en.length).toBeGreaterThan(0);
      expect(project.title.fa.length).toBeGreaterThan(0);
      expect(project.techStack.length).toBeGreaterThan(0);
      expect(project.links.length).toBeGreaterThan(0);
    }

    expect(portfolioContent.skillGroups.length).toBe(3);
    expect(portfolioContent.milestones.length).toBeGreaterThanOrEqual(4);
    expect(portfolioContent.profile.email).toBe("jamilzarei@gmail.com");
    expect(portfolioContent.profile.githubUrl).toBe(
      "https://github.com/JamilZarei"
    );
  });
});
