# Sachinn P Portfolio

A Next.js (App Router) portfolio with a dark terminal aesthetic, centered around one shared theme and a cleaner `src/` structure. The live app keeps the Vanta hero background, canvas effects, custom cursor, orbiting skills, and typed terminal section, but the content and motion logic now live in dedicated modules instead of being scattered across the section components. It builds to a fully static export (`out/`) for Netlify.

## Stack

- Next.js 16 (App Router, static export) for routing, builds, and prerendering
- React 19 for the UI structure (Server Components by default; interactive sections are Client Components)
- Plain CSS for styling
- Three.js + Vanta.js (NET) from CDN for the animated hero background
- GSAP + ScrollTrigger for scroll reveals and the hero intro/parallax
- Lenis for smooth scrolling, synced to GSAP's ticker
- `next/font` (self-hosted) for `Inter` (UI/headings) and `JetBrains Mono` (terminal/labels)

## Local Development

```bash
npm install
npm run dev
```

Build the production bundle with:

```bash
npm run build
```

Preview the production build with:

```bash
npm run preview
```

## Project Notes

- No environment variables are required for the current site.
- The portfolio is rendered through the App Router root layout and page in [`src/app/layout.jsx`](/home/sachinn-p/Codes/MySite/src/app/layout.jsx) and [`src/app/page.jsx`](/home/sachinn-p/Codes/MySite/src/app/page.jsx); SEO metadata lives in the layout's `metadata` export.
- Shared copy and project data live in [`src/content/siteContent.js`](/home/sachinn-p/Codes/MySite/src/content/siteContent.js).
- Shared animation logic lives in [`src/hooks`](/home/sachinn-p/Codes/MySite/src/hooks).
- Reusable UI primitives live in [`src/components/common`](/home/sachinn-p/Codes/MySite/src/components/common).
- Small shared utilities live in [`src/utils`](/home/sachinn-p/Codes/MySite/src/utils).
- Theme tokens live in [`src/theme/tokens.css`](/home/sachinn-p/Codes/MySite/src/theme/tokens.css).
- Styles are split by concern under [`src/styles`](/home/sachinn-p/Codes/MySite/src/styles).
- Project-owned icons for the live skills orbit live under [`public/icons`](/home/sachinn-p/Codes/MySite/public/icons).
- Legacy Bootstrap/template sections and vendor bundles were removed from the active `src/` tree.
