# Studio 68 — Company Profile

Independent five-person design and engineering collective website built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, **GSAP**, and **Lenis**, following the measured Swiss-Brutalist Editorial specification in [design.md](./design.md).

## Team (Commoners)

| Name | NIM | Role |
|---|---|---|
| **Muhamad Surya Nugraha** | `102022680017` | DevSecMLOps Engineer |
| **Kevin Septianus Tjahjadi** | `102022680021` | Creative Technologist & Frontend Architect |
| **Tegar Fadillah** | `102022680009` | Head of Visual & Design Systems |
| **M Syahputra Atanggae** | `102022680029` | Backend & Systems Engineer |
| **Muhammad Hafid Sukarno** | `102022680016` | Product Designer & QA Strategist |

## Architecture & Highlights

- **Design System (`design.md`):** Off-white (`#f4f4f4`) + Charcoal (`#252424`) + Electric Acid-Yellow (`#ffea28`), zero-gap `1px` hairline grid overlays, dual Light/Dark `[data-theme]` switching, and tactile analog film-grain backdrop.
- **Desktop Horizontal Scroll Showcase (`/`):** Vertical wheel maps smoothly to horizontal navigation inside the `calc(100svh - 156px)` gallery frame, with keyboard controls and automatic vertical reflow on mobile/tablet.
- **Interactive Meet the Team (`/commoners` & `/commoners/[slug]`):** 2-column 50/50 split-tile directory with bottom-up solid curtain wipe (`height: 0 -> 100%`), `#ffea28` color inversion, and portrait zoom.
- **Full Multi-Page Experience:** `/`, `/work`, `/work/[slug]`, `/expertise`, `/commoners`, `/commoners/[slug]`, `/careers`, and `/contact`.
- **Accessibility:** WCAG AA contrast pairs, visible `:focus-visible` outlines across both themes, keyboard-accessible mobile drawer (`Escape` close), marquee pause/play controls, and full `prefers-reduced-motion` support.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Production Build

```bash
npm run build
npm start
```
