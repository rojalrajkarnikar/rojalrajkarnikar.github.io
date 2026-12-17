# Rojal Rajkarnikar - Marketing Portfolio

A static, single-page React + TypeScript + Vite + Tailwind CSS portfolio featuring an eye-following hero character video, an editorial About & Timeline page with offline World/USA travel maps, an interactive Projects section of 7 data/marketing projects, a full-resolution Design Gallery with YouTube/TikTok embeds, and a Contact footer.

## Framework & Versions

- **React:** `^18.3.1` (`react`, `react-dom`)
- **TypeScript:** `^5.6.3`
- **Vite:** `^6.0.3`
- **Tailwind CSS:** `^3.4.17` (`autoprefixer` `^10.4.20`, `postcss` `^8.4.49`)
- **Node.js required:** `>= 18.0.0` (LTS `20.x` recommended)
- Exact resolved versions are locked in `package-lock.json`.

## Commands

```bash
# Install dependencies
npm install

# Run local dev server
npm run dev

# Type-check and build for production (outputs to dist/)
npm run build

# Preview production build locally
npm run preview
```

### Deploy to GitHub Pages

This project uses `base: './'` in `vite.config.ts`, relative asset paths (`./...`), hash routing (`#home`, `#about`, `#projects`, `#gallery`, `#contact`), `public/.nojekyll`, and `public/404.html`, so it works cleanly on both `https://<username>.github.io/<repo>/` and a custom domain without 404 errors on refresh.

### Publish as the new root site: `rojalrajkarnikar.github.io`

This repo is ready to publish. A GitHub Actions workflow is included at `.github/workflows/deploy.yml` (builds with `npm ci && npm run build`, deploys `dist/` to Pages on every push to `main`).

1. On GitHub, create a **new public repository named exactly `rojalrajkarnikar.github.io`** (do not initialize it with a README).
2. Push the contents of this folder to that repo's `main` branch (the files in this folder become the repo root; do not push `node_modules/` or `dist/`).
3. In the new repo: **Settings -> Pages -> Build and deployment -> Source: GitHub Actions** (one-time step).
4. Wait for the "Deploy portfolio to GitHub Pages" action to finish (Actions tab), then open https://rojalrajkarnikar.github.io and click through Home, About, Projects (7 projects), Gallery, Contact, the Resume download, and each project page.
5. Keep the old site (repo `rojal.github.io`, https://rojalrajkarnikar.github.io/rojal.github.io) live as a backup until the new root site is tested. Only then update resume/LinkedIn/application links to the new root URL.

Option B (`gh-pages` branch):
```bash
npm run build
npx gh-pages -d dist
```

## Folder Structure

```text
mainframe-landing/
├── index.html                  # App shell + HelveticaNowDisplay font links
├── package.json                # Dependencies and npm scripts
├── package-lock.json           # Locked dependency versions
├── vite.config.ts              # Vite config (base: './' for GitHub Pages)
├── tsconfig.json               # TypeScript compiler config
├── tailwind.config.js          # Tailwind CSS config
├── postcss.config.js           # PostCSS config
├── .gitignore                  # Excludes node_modules, dist, .env
├── README.md                   # This file
├── public/
│   ├── .nojekyll               # Disables Jekyll on GitHub Pages
│   ├── 404.html                # Redirects direct links/refreshes to hash routes
│   ├── hero-character.mp4      # 1280x720 widescreen scrub-optimized hero video
│   ├── images/                 # 18 Portfolio Pictures assets (Project covers + Gallery)
│   ├── travel/                 # 46 converted JPEG travel photos (World + USA states)
│   └── portfolio-projects/     # 6 standalone HTML project pages, SQL, CSV, MD, XLSX, PNGs
└── src/
    ├── main.tsx                # React DOM entrypoint
    ├── index.css               # Tailwind layers, font vars, animations
    ├── mapData.ts              # Offline inline SVG paths (176 world, 51 US states, pins)
    └── App.tsx                 # Full multi-page/scroll portfolio app
```

## What Is Finished

- **Hero (`#home`):** Eye-following mouse/touch-scrubbed 16:9 character video (`./hero-character.mp4`), oversized `I'm Rojal` / `Rojal Rajkarnikar.` / `Marketing. Data. Design.` intro, crisp non-blurred typography, uniform outline pill buttons (`About`, `Projects`, `Gallery`), and `Rojal® ✳` top-left logo.
- **Persistent Color-Coded Header:** Shifts color per page (transparent/charcoal on Home, off-white on About, deep crimson on Projects, white on Gallery, matte charcoal on Get in Touch) with no commas between nav links and no `Back to Home` buttons.
- **01 / About Me (`#about`):** Editorial layout with `Big ideas. Clear data. Real impact.`, achievements/resume dates, and interactive horizontal (2018-2026) + vertical timeline (including **WindPower Nepal 2020-2022**).
- **Around the World (ONLY on `#about`, hidden on Home scroll):** Offline SVG World Map (**14 countries**, including **Vatican City** with its own pin inside Rome) and USA States Map (**20 states**, including **Kentucky**), wired to **46 converted JPEG travel photos** (including `.HEIC` files converted cleanly to JPEG) plus a client-side `+ Add photo` upload preview.
- **02 / Projects (`#projects`):** All 7 projects (marketing first, investment dashboard last) with photography covers, filter tabs (`All`, `SQL`, `BI & Excel`, `Marketing`), and a scrollable viewer modal showing uncropped charts/dashboards, KPIs, notes, and links to standalone HTML pages/scripts/datasets:
  1. Marketing Campaigns - Case Studies & Video (`Real Work`)
  2. Excel Sales Trend Analysis (`Sample Data`, downloadable workbook)
  3. SQL Data Cleaning - Real Estate (`Sample Data`)
  4. COVID-19 Data Exploration in SQL (`Real Public Data`)
  5. Tableau Dashboard - Sales & Campaign (`Tableau-Ready · Sample`)
  6. Power BI Dashboard - Supply-Chain KPIs (`Power BI-Ready · Sample`)
  7. Investment Portfolio Dashboard - Google Sheets (`Client-Style · % Only`, percentages only, no downloadable client workbook, not investment advice)
- **03 / Gallery (`#gallery`):** 11 curated `Portfolio Pictures` cards with hover zoom and full uncropped lightbox viewing, `+ Add design image` live preview upload, plus **Video & Social Reels** (2 embedded YouTube videos from Windpower Nepal + 3 `@websteru` TikTok reel cards).
- **04 / Say Hello (`#contact`):** Matte charcoal contact section acting as both the persistent footer and standalone `#contact` page, with underline inputs, topic dropdown, validation, and a `mailto:rajkarnikar.rojal@gmail.com` handoff.

## What Is Still Unfinished / Needs Review Before Publishing

- **Contact form backend:** The form does **not** send emails silently on its own. It opens the visitor's email app via `mailto:rajkarnikar.rojal@gmail.com`. To deliver messages directly from the site, wire the submit handler to a static form backend (e.g., Formspree, Web3Forms, or EmailJS).
- **Stocks workbook removed for publishing:** the raw `Stocks_Client_Cleaned.xlsx` is intentionally NOT in this package. The public investment page displays aggregated percentages only. Do not add the raw workbook or a live client sheet link unless client permission is confirmed.
- **Optional missing travel photos:**
  - `Rojal Nepal.NEF` (24.6 MB raw Nikon file) was intentionally skipped.
  - `Rojal NYC.JPG` was missing at staging time (New York already has `us_ny.jpg`).
  - Belgium (`BE`), Qatar (`QA`), and several US states (`NH`, `OH`, `IN`, `AR`, `OK`, `KS`, `NC`, `KY`) currently have no photo assigned and can be populated by dropping `.jpg` files into `public/travel/` and adding entries in `src/App.tsx`.
- **Custom domain:** Add a `public/CNAME` file once you purchase your custom domain.
- **External fonts:** `index.html` loads `HelveticaNowDisplay-Medium` and `HelveticaNowDisplayW01-Rg` from `db.onlinewebfonts.com`. Falls back gracefully to `'Helvetica Neue', Arial, sans-serif` if blocked or offline.
- **Client-side uploads:** The `+ Add photo` / `+ Add design image` buttons preview images in browser memory only; they do not persist to disk after reload.

## Environment Variables

No secret values or `.env` files are required to run or build the site as-is. If you later connect a form backend, you may optionally introduce:

- `VITE_FORMSPREE_ENDPOINT` (optional, not yet wired in `src/App.tsx`) - public Formspree endpoint URL for direct contact form submissions.
