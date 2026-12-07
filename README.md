# Clear Compass Desk

Research advisory, proposal and thesis consultancy, KoboToolbox / SPSS / R data analysis, and SME web development platform founded by **Lucas Ruwah** (`BSN, MPH Candidate`) in Parklands, Nairobi.

---

## Multi-Page Route Table

| Route | View | Key Purpose |
| :--- | :--- | :--- |
| `/` | Home | Asymmetric 12-column hero spread with branded showcase graphic, 4-column Practice Ledger Strip, 4-step advisory workflow, and practice directory |
| `/services` | Services & Rate Card | Two-tier rate card, `KES` / `USD` currency switcher, category filters, keyword search, expandable deliverables, International Student Desk, and Pre-Book state handoff |
| `/credentials` | Founder & Credentials | Executive founder portrait & quote, academic/symposium dossier, OSF & TVET credentials, and Kenya coverage corridor |
| `/outcomes` | Client Wins & Stories | Filterable institutional approval ledger (`Approved`, `Concept approved`, `Live`) and client testimonials |
| `/publications` | Publications & OSF | Numbered scholarly bibliography, one-click APA citation copier, OSF protocol DOI copier, and external repository links |
| `/contact` | Consultation & Map | Dual-mode consultation scheduler & 10-second WhatsApp dispatch, copyable summary brief, direct channels, and interactive Parklands Leaflet map |
| `*` | 404 Recovery | Clean route recovery back to `/` or `/services` |

---

## Key Features

- **Editorial Color & Typography System**: Warm ivory paper canvas (`#FAF8F3`), structural warm surfaces (`#F2EFE7`), hairline borders (`#DFDBD0`), deep midnight navy (`#0A2342`), warm brass gold (`#D2A74E`), and ink charcoal (`#0D1B2A`), paired with `Fraunces`, `Plus Jakarta Sans`, and `JetBrains Mono` (`tabular-nums`).
- **Strict 3-Zone Responsive Header**: Sticky navigation bar with inline desktop links at `lg:` (1024px+) so tablet viewports never clip, paired with an accessible slide-down drawer (`Escape`-key and route-change auto-close).
- **Optimized Visual Assets**: Responsive WebP and progressive JPEG hero visuals (`hero-compass-640.webp` / `hero-compass.webp`) preloaded in `index.html`, plus inlined WebP founder portraits (`founderAvatar.ts` and `founderPortrait.ts`) for instant rendering.
- **Interactive Rate Card & State Handoff**: Live `KES` / `USD` conversion (`129 KES/USD`), category filtering, keyword search, expandable service deliverables, and `"Pre-Book This Service"` routing to `/contact` with the chosen service pre-selected.
- **Interactive Parklands Leaflet Map**: Street Map / Satellite layer toggle, 1 km Meeting Zone circle overlay toggle, compact `+` / `−` / `Reset` controls, disabled scroll-wheel hijack, `ResizeObserver` container syncing, 4 quick local landmark pins with popups, copyable GPS coordinates, and direct Google Maps directions.
- **Cross-Browser Clipboard & WhatsApp Dispatch**: `copyToClipboard` utility (with `execCommand` fallback) for M-Pesa, phone numbers, emails, APA citations, OSF DOI, GPS coordinates, and formatted WhatsApp consultation briefs.
- **Static Host SPA Deployment Readiness**: Configured with `public/_redirects` (Netlify / Cloudflare Pages) and `vercel.json` (Vercel) so subpage refreshes and direct URL visits resolve cleanly.

---

## Tech Stack

- **Framework**: React 19 + TypeScript + Vite
- **Routing**: React Router (`react-router-dom`)
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Mapping**: Leaflet (`leaflet`)
- **Icons**: Lucide React (`lucide-react`) & Simple Icons (`simple-icons`)

---

## Local Setup & Scripts

```bash
# Install dependencies
npm install

# Start development server on port 3000
npm run dev

# Run TypeScript type checks
npm run lint

# Build production bundle into dist/
npm run build

# Preview the production build locally
npm run preview
```

---

## Deployment

Build the static production bundle with `npm run build` and deploy the generated `dist/` folder to any static host:

- **Netlify / Cloudflare Pages**: Handled automatically via `public/_redirects` (`/* /index.html 200`).
- **Vercel**: Handled automatically via `vercel.json` SPA rewrites.

---

## Directory Tree

```text
├── public/
│   ├── _redirects
│   ├── favicon.svg
│   ├── hero-compass-640.jpg
│   ├── hero-compass-640.webp
│   ├── hero-compass.jpg
│   ├── hero-compass.webp
│   └── social-share-Df4qrT5P.jpg
├── src/
│   ├── assets/
│   │   ├── founderAvatar.ts
│   │   └── founderPortrait.ts
│   ├── components/
│   │   ├── BrandMark.tsx
│   │   ├── ErrorBoundary.tsx
│   │   ├── Footer.tsx
│   │   ├── Navbar.tsx
│   │   ├── ParklandsMap.tsx
│   │   ├── ScrollToTop.tsx
│   │   └── WhatsAppIcon.tsx
│   ├── data/
│   │   └── compassData.ts
│   ├── pages/
│   │   ├── ContactPage.tsx
│   │   ├── CredentialsPage.tsx
│   │   ├── HomePage.tsx
│   │   ├── NotFoundPage.tsx
│   │   ├── OutcomesPage.tsx
│   │   ├── PublicationsPage.tsx
│   │   └── ServicesPage.tsx
│   ├── utils/
│   │   └── clipboard.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .env.example
├── index.html
├── package.json
├── README.md
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

---

## Contact Details

- **Founder**: Lucas Ruwah, BSN, MPH Candidate
- **WhatsApp / Safaricom / M-Pesa (Pochi la Biashara)**: `+254 724 414 166`
- **Airtel**: `+254 733 462 550`
- **Email**: `hello.clearcompassdesk@gmail.com` · `ruwlucas@gmail.com`
- **Location**: Parklands, Nairobi, Kenya (`-1.2614° S, 36.8172° E`)
- **Hours**: 8am–9pm EAT daily

---

*Developed by MULWA.*
