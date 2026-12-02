# Jamil Zarei — Personal 3D Portfolio

Interactive bilingual (**Persian RTL** / **English LTR**) 3D personal portfolio built with **Next.js 15**, **TypeScript**, **Tailwind CSS v4**, and **React Three Fiber**.

**Live Demo:** [jamil-zarei.vercel.app](https://jamil-zarei.vercel.app)

## Features

- **Interactive 3D Stage**: Persistent code-driven React Three Fiber scene (faceted geometric core, orbital rings, and particle field) synchronized with scroll progress and pointer parallax.
- **Adaptive Quality Tiers**: Automatically selects `full` (desktop), `reduced` (mobile / low-core devices), or `static` fallback (`prefers-reduced-motion` or unavailable WebGL).
- **Bilingual Routing**: Static-generated `/fa` (default, RTL with local Shabnam font) and `/en` (LTR with Inter font) routes with instant language switching.
- **Sections**: Hero, About & Filterable Experience/Education Timeline, Honors & Certifications, Grouped Technical Skills, Filterable Projects with Detail Modal, and Contact with direct channels & API route.
- **Optional Ambient Sound**: Zero-asset Web Audio API ambient synth with navbar mute/unmute control.

## Tech Stack

- **Framework**: Next.js 15 (App Router, SSG) & React 19
- **Language**: TypeScript (strict mode)
- **3D Graphics**: Three.js, `@react-three/fiber`, `@react-three/drei`
- **Styling & Animation**: Tailwind CSS v4, Framer Motion, Lucide Icons
- **Testing**: Vitest

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

- `npm run dev` — Start development server
- `npm run build` — Production build
- `npm run start` — Start production server
- `npm run typecheck` — TypeScript check (`tsc --noEmit`)
- `npm test` — Run unit tests (`vitest run`)

### Optional Contact Email Delivery

Copy `.env.example` to `.env.local` and set `RESEND_API_KEY` if you want direct email delivery from `/api/contact`. Without an API key, the form validates input and falls back cleanly to a pre-filled `mailto:` link.
