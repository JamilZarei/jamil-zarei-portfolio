# Code-driven React Three Fiber persistent Stage

We render a single persistent WebGL **Stage** using React Three Fiber and Drei, synchronized to single-page scroll progress, using procedural/code-driven 3D geometry and lighting instead of Spline scenes or heavy external `.glb` models. This keeps initial load fast, avoids WebGL context loss between sections, and lets the scene degrade cleanly across **Quality Tiers** (full, reduced on mobile, static fallback on `prefers-reduced-motion` or missing WebGL).

## Considered Options

- **Spline embeds**: Richer pre-built visuals, but heavy payloads, third-party runtime overhead, and less control over scroll choreography and mobile degradation.
- **Per-route canvases (multi-page)**: Simpler isolation, but causes WebGL context teardown/re-creation and visual flicker during navigation.
- **CSS 3D + Framer Motion only**: Zero WebGL cost, but cannot deliver true lighting, depth, and interactive 3D geometry.
