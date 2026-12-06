# Yatendra — Creative Designer & Developer

A multi-route React 18 / Vite portfolio inspired by the supplied Arvian reference. Tailwind configuration, custom editorial CSS, GSAP ScrollTrigger and Lenis are included.

## Start

```sh
npm install
npm run dev
```

Production: `npm run build` and `npm run preview`. Deploy `dist` to Netlify or Vercel; SPA rewrites are included. Node 18+ recommended.

## Structure

- `src/App.jsx`: routing, smooth scroll, page transition and preloader
- `src/components/`: navigation, reusable sections and UI
- `src/pages/Pages.jsx`: home, work, eight project details, about, contact, blog, ten article details and 404
- `src/data/content.js`: profile, social links, project and blog content, experience, services, sample testimonials
- `src/hooks/`: scroll reveals and SEO metadata
- `src/lib/`: GSAP setup and motion preferences
- `src/global.css`: fonts, responsive layout and global design tokens
- `public/images/`: original vector illustrations and mockups

## Before publishing

Replace the illustrated PNG portrait with your own transparent PNG/WebP and replace the vector concept mockups with your actual work or photography. Edit image references in Sections.jsx, Pages.jsx and content.js. The project examples are marked concept studies; testimonials are explicitly sample copy. Confirm your experience timeline and replace placeholder social links. The contact form opens a prefilled email draft; connect a real endpoint for direct delivery. Fonts are fetched from Google Fonts with fallbacks. Adjust the accent in global.css and tailwind.config.js. Verify SEO and accessibility, test at the requested viewport sizes and run the production build on a network-connected machine.

## Verification and limitations

The npm registry was unreachable in the creation environment; dependencies could not be installed, so the browser, production build and viewport tests are not verified. The implementation uses original SVG illustrations rather than photorealistic generated assets, CSS sticky stacking rather than a fully pinned GSAP sequence, and simplified motion/filter effects. It is a complete editable starting project, not a certified pixel-perfect or production-tested recreation.

## Premium visual update
Project and journal covers are locally stored WebP crops of original AI-generated editorial imagery. The hero is a segmented concept portrait, not a verified likeness of Yatendra. Replace it with your own transparent PNG for an authentic personal portfolio. Gallery close-ups reuse the cover imagery; original schematic SVG layouts remain as supporting visuals. The generated design concept is an art-direction reference, not a screenshot of the running site.
