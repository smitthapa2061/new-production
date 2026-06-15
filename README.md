# General Esports — Website

A modern, production-ready Next.js 15 (App Router) rebuild of the General Esports agency website.

## Stack
- Next.js 15 (App Router)
- React 18
- Tailwind CSS
- Framer Motion
- Lucide React (icons)
- Swiper.js (team carousel)

## Design tokens
- Colors: `paper` (#FFFFFF) background, `ink` (#0A0E14) text/dark sections, `electric.red` (#E8273A) and `electric.blue` (#2D6CFF) accents.
- Fonts: Oswald (display/headings), Inter (body), JetBrains Mono (eyebrows/data labels).

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build

```bash
npm run build
npm run start
```

## Structure

```
app/
  layout.jsx       - root layout, fonts, metadata
  page.jsx          - page composition
  globals.css       - global styles & tailwind
components/
  Navbar.jsx
  Hero.jsx
  Services.jsx      - also exports shared <SectionHeading />
  Stats.jsx
  Features.jsx
  Projects.jsx
  Team.jsx
  Clients.jsx
  Contact.jsx
  Footer.jsx
lib/
  data.js           - all content as reusable arrays
```

## Notes
- The hero's "broadcast HUD" visual and project thumbnails are built with CSS/SVG-style placeholders so the project runs without external image assets. Swap in real photography/screenshots by replacing the placeholder `div`s in `Hero.jsx` and `Projects.jsx` with `next/image`.
- The contact form posts to Web3Forms using the access key from the original site.
- All animations respect `prefers-reduced-motion`.
