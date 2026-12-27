import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Jamil Zarei — Petroleum Engineer & Software Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 76px",
          background:
            "radial-gradient(circle at 82% 24%, rgba(34,211,238,0.22), transparent 45%), radial-gradient(circle at 18% 82%, rgba(245,158,11,0.16), transparent 42%), #050811",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "14px",
                border: "2px solid rgba(34,211,238,0.55)",
                background: "rgba(34,211,238,0.12)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                fontWeight: 700,
                color: "#67e8f9",
              }}
            >
              JZ
            </div>
            <div style={{ fontSize: "22px", color: "#94a3b8" }}>
              jamil-zarei.vercel.app
            </div>
          </div>

          <div
            style={{
              display: "flex",
              padding: "10px 20px",
              borderRadius: "999px",
              border: "1px solid rgba(251,191,36,0.35)",
              background: "rgba(251,191,36,0.1)",
              color: "#fde68a",
              fontSize: "18px",
            }}
          >
            FA · EN Bilingual Portfolio
          </div>
        </div>

        {/* Center Identity */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "72px",
              fontWeight: 800,
              letterSpacing: "-0.02em",
              color: "#ffffff",
              lineHeight: 1.1,
            }}
          >
            Jamil Zarei
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              fontSize: "34px",
              fontWeight: 600,
            }}
          >
            <span style={{ color: "#22d3ee" }}>Petroleum Engineer</span>
            <span style={{ color: "#475569" }}>·</span>
            <span style={{ color: "#fbbf24" }}>Software Developer</span>
          </div>
          <div
            style={{
              fontSize: "23px",
              color: "#cbd5e1",
              maxWidth: "920px",
              lineHeight: 1.5,
            }}
          >
            MSc Sharif University of Technology · Reservoir &amp; Production
            Engineering · Python, OpenFOAM, Next.js &amp; FastAPI
          </div>
        </div>

        {/* Bottom tech pills */}
        <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
          {["Petrel & Pipesim", "OpenFOAM CFD", "Python & FastAPI", "Next.js & TypeScript"].map(
            (label) => (
              <div
                key={label}
                style={{
                  padding: "10px 20px",
                  borderRadius: "12px",
                  border: "1px solid rgba(255,255,255,0.14)",
                  background: "rgba(15,23,42,0.75)",
                  fontSize: "18px",
                  color: "#e2e8f0",
                }}
              >
                {label}
              </div>
            )
          )}
        </div>
      </div>
    ),
    size
  );
}
