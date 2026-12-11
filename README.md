# sirawich.com — Sirawich Ingkawatcharakul Portfolio

[![Live Website](https://img.shields.io/badge/Live_Website-sirawich.com-111111?style=for-the-badge)](https://sirawich.com)
[![Cloudflare Workers](https://img.shields.io/badge/Hosted_on-Cloudflare_Workers-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)](https://sirawich.com)
[![React 19](https://img.shields.io/badge/React-19-149ECA?style=for-the-badge&logo=react&logoColor=white)](https://react.dev)
[![Vite 6](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

![sirawich.com Portfolio Preview](./public/og-image.jpg)

Personal bilingual (**English / ภาษาไทย**) portfolio website for **Sirawich Ingkawatcharakul (สิรวิชญ์ อิงควัชรกุล / Bom)** — Digital Innovation graduate from Chiang Mai University (ICDI, 2023–2026), incoming **SCB Internship Program** intern (Software QA Management Division, Jan–Apr 2027), and former Digital Transformation intern at **Science and Technology Park (CMU STeP)**.

เว็บไซต์พอร์ตโฟลิโอส่วนตัวสองภาษา (EN/TH) รวบรวม **12 โปรเจกต์จริง** ด้าน AI Automation, Health-Tech, Fintech, Data Visualization และ Web Applications พร้อมประวัติการศึกษา ประสบการณ์ฝึกงาน ใบรับรอง และโพสต์กิจกรรมสำคัญ

- **Live Website:** [https://sirawich.com](https://sirawich.com)
- **About, Experience & Certificates:** [https://sirawich.com/about](https://sirawich.com/about)
- **Resume (PDF):** [https://sirawich.com/Sirawich-Ingkawatcharakul-Resume.pdf](https://sirawich.com/Sirawich-Ingkawatcharakul-Resume.pdf)

---

## Key Features

- **Interactive 3D Concave Cylindrical Carousel (`ConcaveRing`)** — Smooth physics-driven 3D project ring with drag/swipe, wheel scroll, keyboard navigation, center-card zoom-to-open, side-card click-to-center, on-demand `requestAnimationFrame`, and `prefers-reduced-motion` support.
- **Filterable & Sortable Project Directory (`ProjectIndex`)** — Filter across 5 categories or curated Picks, sort by Category / Newest / Shuffle, with sticky desktop/tablet preview and clean inline thumbnails on mobile.
- **Full Bilingual Experience (EN / TH)** — Instant English/Thai toggle persisted via `localStorage` with dynamic `<html lang="en|th">` synchronization.
- **Production SEO & 15-Route Static Prerendering** — Clean History API routes (`/`, `/about`, 12 `/project/<slug>` pages, and true HTTP `404`), post-build static HTML prerendering with route-specific `<title>`, `<link rel="canonical">`, Open Graph / Twitter cards, Schema.org JSON-LD, auto-generated `sitemap.xml`, `robots.txt`, and `llms.txt`.
- **Performance & Asset Optimization** — All raster imagery optimized to retina WebP with explicit intrinsic `width`/`height` dimensions, vector SVG QR codes, adaptive light/dark SVG favicon, route/modal `React.lazy()` code splitting, and immutable 1-year edge caching for hashed bundles.
- **Accessibility (WCAG AA) & Hardened Security** — Focus trap & focus restoration in `Lightbox`, roving `tabIndex`, skip-to-content link, soft hover dimming (`opacity: 0.62`), TLS 1.2+/1.3, HSTS preload, DNSSEC, CAA/SPF/DMARC, and strict CSP/Security Headers via Cloudflare Workers Static Assets.

---

## Showcased Projects (12)

| # | Project | Category | Portfolio Page | Live Demo | GitHub |
|---|---|---|---|---|---|
| 1 | **ScanalyzeApp** *(2nd Runner-up, ICDI Pitching Day 2026)* | Startup & Health-Tech | [Case Study](https://sirawich.com/project/scanalyze-app) | [WebApp](https://scanalyzewebapp.canalyze-pp.workers.dev) · [TestFlight](https://testflight.apple.com/join/DWEXskHt) | — |
| 2 | **SmartMeter Web App** | CMU STeP Internship | [Case Study](https://sirawich.com/project/smartmeter) | [Live App](https://waterrrrrr.vercel.app) | [Repo](https://github.com/Sirawich1101/Waterrrrrr) |
| 3 | **STeP CMU Document System** | CMU STeP Internship | [Case Study](https://sirawich.com/project/step-document-request) | [LIFF App](https://liff-s-te-p.vercel.app) | [Repo](https://github.com/Sirawich1101/STeP-CMU) |
| 4 | **PM Workspace — STeP CMU** | CMU STeP Internship | [Case Study](https://sirawich.com/project/pm-workspace) | [Live App](https://pm-workspace-ashy.vercel.app) | [Repo](https://github.com/Sirawich1101/PM_workspace) |
| 5 | **Scanalyze Mobile Prototype** | Startup & Health-Tech | [Case Study](https://sirawich.com/project/scanalyze-prototype) | [Live App](https://scanalyze-mu.vercel.app) | [Repo](https://github.com/Sirawich1101/Scanalyze) |
| 6 | **AI Food Tracker (LINE)** | AI & Automation | [Case Study](https://sirawich.com/project/ai-food-tracker) | — *(LINE + n8n + Gemini)* | — |
| 7 | **SecondHome** | Web Apps & Fintech | [Case Study](https://sirawich.com/project/second-home) | [Live App](https://second-home-olive.vercel.app) | [Repo](https://github.com/Sirawich1101/Second-home) |
| 8 | **RealTimeWealth** | Web Apps & Fintech | [Case Study](https://sirawich.com/project/realtime-wealth) | [Live App](https://real-time-wealth.vercel.app) | [Repo](https://github.com/Sirawich1101/RealTimeWealth) |
| 9 | **Law Graduate Employment Stats** | Data & Interactive | [Case Study](https://sirawich.com/project/law-graduate-stats) | [Live App](https://employment-statistics-of-law-gradua.vercel.app) | [Repo](https://github.com/Sirawich1101/Employment-Statistics-of-Law-Graduates) |
| 10 | **Travella** | AI & Automation | [Case Study](https://sirawich.com/project/travella) | [Live App](https://travella-khaki.vercel.app) | [Repo](https://github.com/Sirawich1101/Travella) |
| 11 | **Go to Japan Update** | Web Apps & Fintech | [Case Study](https://sirawich.com/project/go-to-japan) | [Live App](https://go-to-japan-update.vercel.app) | [Repo](https://github.com/Sirawich1101/Go-to-Japan-update) |
| 12 | **WordleByClaude** | Data & Interactive | [Case Study](https://sirawich.com/project/wordle-by-claude) | [Live App](https://wordle-by-claude.vercel.app) | [Repo](https://github.com/Sirawich1101/WordleByClaude) |

---

## Tech Stack & Architecture

- **Frontend:** React 19, Vite 6, Tailwind CSS 4, `lucide-react`
- **Routing & Prerendering:** Clean History API routing + legacy hash redirect (`#about`, `#project/<slug>`), with [`scripts/prerender.mjs`](./scripts/prerender.mjs) generating 15 static HTML entrypoints (`dist/index.html`, `dist/about/index.html`, 12 `dist/project/<slug>/index.html`, `dist/404.html`) and `dist/sitemap.xml` on every build.
- **Hosting & Edge Security:** Cloudflare Workers Static Assets ([`wrangler.jsonc`](./wrangler.jsonc), [`public/_headers`](./public/_headers)) with `drop-trailing-slash`, true `404-page`, HSTS preload, CSP, and immutable asset caching.

```text
├── index.html                   # App shell, adaptive favicons, fonts, SEO/pre-hydration markers
├── scripts/
│   └── prerender.mjs            # Post-build static HTML (15 routes) + sitemap.xml generator
├── public/                      # Optimized WebP/SVG assets, favicons, manifest, PDF, _headers, robots.txt, llms.txt
├── src/
│   ├── main.jsx                 # Entrypoint wrapped in ErrorBoundary
│   ├── App.jsx                  # History API router, scroll memory, header/footer, lazy routes
│   ├── index.css                # Design tokens, responsive typography, reduced-motion & print rules
│   ├── utils/
│   │   └── navigation.js        # Semantic <a> SPA click interception helper
│   ├── data/
│   │   ├── projectsData.js      # Profile, categories, 12 projects, institutions, LinkedIn posts
│   │   ├── aboutData.js         # Lazy-loaded About data (education, experiences, skills, certificates)
│   │   └── assetDimensions.js   # Intrinsic width/height map for CLS prevention
│   └── components/
│       ├── ConcaveRing.jsx      # On-demand 3D concave cylindrical project showcase
│       ├── ProjectIndex.jsx     # Filterable, sortable project directory with sticky preview
│       ├── ProjectDetail.jsx    # Project case study page with gallery & QR drawer
│       ├── AboutPage.jsx        # Biography, experience, education, skills, certificates
│       ├── LinkedInPosts.jsx    # Shared LinkedIn highlights component
│       ├── Lightbox.jsx         # Accessible fullscreen image gallery dialog with focus trap
│       ├── WaveWordmark.jsx     # Variable-weight wave wordmark
│       ├── NotFound.jsx         # Styled 404 view with noindex meta tag
│       └── ErrorBoundary.jsx    # React runtime error recovery boundary
└── wrangler.jsonc               # Cloudflare Workers Static Assets configuration
```

---

## Local Development & Deployment

```bash
# Install dependencies
npm install

# Run local dev server (http://localhost:5173)
npm run dev

# Build production bundle + prerender all 15 static HTML routes & sitemap.xml
npm run build

# Preview production build locally
npm run preview

# Build and deploy to Cloudflare Workers
npm run deploy
```

---

## Contact & Links

- **Website:** [https://sirawich.com](https://sirawich.com)
- **GitHub:** [github.com/Sirawich1101](https://github.com/Sirawich1101)
- **LinkedIn:** [Sirawich Ingkawatcharakul](https://www.linkedin.com/in/sirawich-ingkawatcharakul-a131562b9/)
- **Facebook:** [Sirawich Ingkawatcharakul](https://www.facebook.com/sirawichingg/)
- **Email:** [sirawich.ing@gmail.com](mailto:sirawich.ing@gmail.com)
