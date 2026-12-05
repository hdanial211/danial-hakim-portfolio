# Personal Digital Portfolio — Muhammad Danial Hakim Bin Mohd Saofi

BITM2313 Human-Computer Interaction (UTeM FTMK) — High-Fidelity Multi-Page Interactive Digital Portfolio (> 5 Pages).

## Pages Included (> 5 Pages Required)

1. `/` — **Home**: Animated Architectural Hero (Gradient Typography, Isometric Flagship Widget, Preserved Spatial 3D Portrait, Quick Status Strip), 5-Card Interactive Engineering Bento Grid (Animated World Map Arc, Conveyor Pipeline, Filterable Tech Marquee & macOS Dock), Featured Builds, and 4-Photo Polaroid Fan (7 Routed Views > 5 Required).
2. `/about` — **About & Qualities**: Personal Profile, Interactive Personal Qualities Evidence Explorer, Skill Matrix, and Printable Resume Modal.
3. `/academics` — **Academic History**: UTeM Bachelor CS (Software Dev), UTeM Diploma in Electrical Engineering (with Convocation Lightbox & embedded VTech Industrial Training), and SM Teknik Melaka (Civil Engineering).
4. `/works` & `/works/:slug` — **Works & Case Studies**: Category-filterable & searchable showcase of 8 works (WeDRIVE, MBXplore, FTMK Timetable, Bitcoin Investment AI + MCP, Rust/MQL4/MQL5 Trading, Food Delivery, Trip Pagoh, Diploma Hardware & VTech) with nested Before/After Wireframe Sliders and Storyboard Walkthrough Players.
5. `/settings` — **Interface Settings**: Live appearance mode (Daylight/Obsidian AAA), high-contrast borders, reading scale (88%–120%), layout spacing density, reduced motion toggle, and live preview specimen.
6. `/contact` — **Contact**: 1-Click Copy Email/Phone, `.vcf` vCard Download, LinkedIn/JobStreet/GitHub links, and Inline-Validated Inquiry Form.

## Local Run & Build

```bash
npm install
npm run dev       # Local development
npm run build     # TypeScript check + production bundle in dist/
npm run preview   # Preview production build
```

## Quick Live Deployment (for Website Submission Link)

- **Vercel via GitHub**: Connect `hdanial211/danial-hakim-portfolio` in [Vercel New Project](https://vercel.com/new) for automatic CI/CD builds on every GitHub push (`vercel.json` SPA rewrites are preconfigured), or run `npx vercel --prod`.
- **GitHub Pages**: Push to a GitHub repository under `hdanial211` and publish `dist/` (`public/404.html` handles SPA deep-link fallback).

## Submission Deliverables

- Compiled PDF Dossier: `submission/BITM2313_Digital_Portfolio_Muhammad_Danial_Hakim.pdf`
- Individual Full-Page Screenshots: `submission/screenshots/01_Home_Daylight.png` through `08_Home_ObsidianDark.png`
