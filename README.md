# Muthu Freelance Website

A client-focused freelance web design and full-stack development website for **Muthukumaran** (`Muthu`), built to showcase projects, present fixed INR website plans alongside custom builds, and capture project enquiries from both local and international clients.

**Live site:** [muthu-freelance.web.app](https://muthu-freelance.web.app) · **Portfolio:** [muthukumaran-portfolio.web.app](https://muthukumaran-portfolio.web.app) · **GitHub:** [muthukumaranarc/Freelance-Website](https://github.com/muthukumaranarc/Freelance-Website)

![React 19](https://img.shields.io/badge/React-19-20232a?logo=react&logoColor=61dafb)
![Vite 8](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![React Router 7](https://img.shields.io/badge/React_Router-7-ca4245?logo=reactrouter&logoColor=white)
![Spring Boot 4.1](https://img.shields.io/badge/Spring_Boot-4.1-6db33f?logo=springboot&logoColor=white)
![Java 25](https://img.shields.io/badge/Java-25-ed8b00?logo=openjdk&logoColor=white)
![Firebase Hosting](https://img.shields.io/badge/Firebase_Hosting-muthu--freelance-ffca28?logo=firebase&logoColor=black)

---

## Highlights

- **Editorial Landing Page (`/`)** — Warm cream, espresso, deep forest-green (`#133025`), and burnt-orange (`#ff6008`) design system with a sticky navigation bar, `rAF`-throttled scroll-spy highlighting, and a hairline reading-progress bar.
- **Purposeful Motion & Reduced-Motion Support** — Staggered hero entrances, subtle ambient hero artwork float, progressive `IntersectionObserver` scroll reveals (`useReveal`), GPU-targeted transitions, and seamless `12s` CSS cross-fading imagery across **Landing pages** and **Portfolio websites** showcase cards. All motion respects `prefers-reduced-motion: reduce`.
- **Accessible Project Carousel (`#projects`)** — Six personal projects and design concepts with Play/Pause (`aria-pressed`), Previous/Next controls, pill pagination dots, slide counter (`01 / 05` desktop, 6 slides on mobile), mouse drag, touch swipe, and `ArrowLeft` / `ArrowRight` / `Home` / `End` keyboard navigation.
- **International & Custom-Project Positioning** — Highlights direct remote collaboration from Tamil Nadu, India (`IST, UTC+5:30`), full-stack capabilities (`Figma · React · Spring Boot`), and optional currency/budget fields for international clients.
- **Viewport-Locked Enquiry Flow (`/setup`)** — Split-pane layout sized to fit desktop and laptop viewports (`1280×720`, `1440×900`) so the header, plan summary card, and controls stay fixed while only the **Your details** form scrolls internally. Falls back to normal stacked scrolling on mobile (`<= 800px`).
- **Safe Default Enquiries** — With `VITE_API_URL` unset (the default), all forms prepare reviewable email drafts (with a copy fallback for long drafts) and never claim to send messages automatically.
- **Optional Spring Boot Backend** — Companion Java 25 / Spring Boot 4.1 REST API exposing `POST /api/messages` (persisting validated enquiries to a configurable JSONL inbox) plus legacy MongoDB-backed portfolio/admin code kept inactive in the public frontend.

---

## Architecture & Enquiry Flow

The public site reads its catalog directly from frontend source files ([servicesData.js](Frontend/src/data/servicesData.js), [projectsData.js](Frontend/src/data/projectsData.js)), so no database or backend server is required to run or host it.

```mermaid
flowchart LR
  Visitor["Visitor (Desktop / Mobile)"] --> Frontend["React 19 + Vite 8 SPA"]
  Frontend --> Data["Static Catalogue (servicesData & projectsData)"]
  Frontend --> Setup["/setup Plan Enquiry"]
  Setup --> Mode{"VITE_API_URL set?"}
  Mode -->|"No (default)"| Draft["Email Draft Preview + Copy Fallback"]
  Mode -->|"Yes (HTTPS / dev loopback)"| API["Spring Boot API: POST /api/messages"]
  API --> Inbox["Private JSONL Inbox (app.inbox-path)"]
  API --> Success["/success (reference on HTTP 201)"]
```

---

## Public Routes

| Route / Section | Purpose |
| --- | --- |
| `/` (`#hero`) | Hero statement (`Custom sites. Web apps.`), remote positioning, primary CTAs, and retro computer artwork. |
| `#what-i-build` | Continuously cross-fading **Landing pages** and **Portfolio websites** cards plus quick links to plans and contact. |
| `#projects` | Accessible horizontal carousel of 6 personal projects and design concepts with live preview and GitHub links. |
| `#about` | Introduction, studio-lit portrait, factual stack/location/working-model strip, and portfolio link. |
| `#services` | `Business`, `Personal`, and `Custom` plan tabs with URL-synced category state (`?category=...`) over a twilight studio backdrop. |
| `#reviews` | Three-step **Process** (`Define the scope`, `Design and build`, `Review and launch`), `Start a project` CTA, and private feedback email-draft `<dialog>`. |
| `#contact` | Direct email copy button, IST/worldwide/currency note, social links (Instagram, LinkedIn, Email, WhatsApp), and general enquiry form. |
| `/setup` | Plan picker and project enquiry form with `?category=...&plan=...` URL persistence and optional project metadata fields. |
| `/success` | Shows a confirmation reference only immediately after an explicit HTTP `201` API response; otherwise prompts the visitor to confirm before resending. |
| `/admin/*` | Redirects to `/` (legacy admin editors are disabled in active routing). |

---

## Website Plans

Prices are driven by [Frontend/src/data/servicesData.js](Frontend/src/data/servicesData.js) and preserved across `/#services` and `/setup`.

| Category | Plans & Published Prices | Notes |
| --- | --- | --- |
| **Business** | Starter `₹1999` · Professional `₹2999` · Premium `₹3999` | Plus domain charges · 8, 9, and 10 listed inclusions |
| **Personal** | Starter `₹999` · Professional `₹1499` · Premium `₹1999` | Plus domain charges · 8 listed inclusions per tier |
| **Custom** | Landing Page · Portfolio (`Custom pricing`) | Tailored scope, integrations, and international currency quotes |

> **Commercial note:** `#services` displays the published `Pay After Project Completion / no advance payment` badge, while `/setup` and `/success` ask visitors to confirm scope, timing, and payment terms (including domain-charge timing) before committing. See [Frontend/HANDOFF.md](Frontend/HANDOFF.md) for the full operational checklist.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React `^19.2.6`, React Router DOM `^7.18.1`, Vite `^8.0.12`, ESLint `^10.3.0`, Node built-in test runner (`node --test`), plain CSS with custom properties |
| **Backend (optional)** | Java `25`, Spring Boot `4.1.0`, Spring Web, Spring Validation, Spring Data MongoDB, JJWT `0.12.6`, Spring Security Crypto (BCrypt), Lombok |
| **Hosting** | Firebase Hosting (`muthu-freelance`) with SPA rewrite (`**` → `/index.html`) |
| **Media & Assets** | Optimized WebP imagery, inline SVG logo mark (`muthu.svg`), non-render-blocking Google Fonts (`Inter`) |

---

## Project Structure

```text
Freelance-Website/
├── Frontend/
│   ├── public/                   # Static project previews & muthu.svg favicon
│   ├── src/
│   │   ├── api/client.js         # Safe opt-in POST /api/messages client
│   │   ├── assets/               # Optimized WebP hero, portrait, services & build-card frames
│   │   ├── components/           # Hero, WhatIBuild, Projects, About, Services, Reviews, Contact, Setup, Draft, Footer
│   │   │   └── admin/            # Inactive legacy admin editors
│   │   ├── data/                 # servicesData.js, projectsData.js, enquiry.js
│   │   ├── hooks/useReveal.js    # Progressive-enhancement scroll reveal hook
│   │   ├── App.jsx               # Router & metadata management
│   │   └── index.css             # Design tokens, motion curves & reduced-motion rules
│   ├── tests/                    # Node unit tests + local browser enquiry fixture (enquiry.html)
│   ├── .env.example              # Optional VITE_API_URL template (empty by default)
│   ├── .firebaserc               # Default Firebase project (muthu-freelance)
│   ├── firebase.json             # Hosting config (dist + SPA rewrite)
│   ├── HANDOFF.md                # Detailed QA, commercial & backend notes
│   └── package.json
└── Freelance-backend/
    ├── pom.xml                   # Maven config (Spring Boot 4.1.0, Java 25)
    └── src/
        ├── main/                 # Controllers (incl. ContactMessageController), config, models, repos, services
        └── test/                 # MockMvc & context tests
```

---

## Getting Started

### Prerequisites

- **Node.js** (20+ recommended; tested on `v24.22.3`) and **npm**
- **JDK 25** and **Maven** (only if running the optional backend)
- **Firebase CLI** (`firebase-tools`) — only for deploying

### 1. Run the Frontend

```bash
cd Frontend
npm install
npm run dev
```

Vite serves the app locally (typically at `http://localhost:5173`). No `.env` file is required for email-draft mode.

### 2. Run the Optional Backend

```bash
cd Freelance-backend
mvn spring-boot:run
```

Configure the following environment variables before running in production (do not commit secrets or rely on development defaults):

| Variable | Purpose |
| --- | --- |
| `MONGODB_URI` | MongoDB connection string (`Freelance-portfolio` database) |
| `PORT` | Server port (defaults to `8080`) |
| `ADMIN_PASSWORD` | Password for legacy admin auth endpoints (override dev fallback) |
| `JWT_SECRET` | Secret key ≥ 256 bits / 32 chars (override dev fallback) |
| `JWT_EXPIRATION_MS` | Token lifetime in milliseconds (defaults to `86400000`) |
| `CORS_ALLOWED_ORIGINS` | Comma-separated allowed frontend origins |
| `app.inbox-path` | Private persistent path for `POST /api/messages` JSONL storage (defaults to `contact-messages.jsonl`) |

To connect the frontend to an approved backend API, copy `Frontend/.env.example` to `Frontend/.env` and set `VITE_API_URL` to your HTTPS API base URL (without `/api/messages`), then rebuild. Never place secrets in `VITE_*` variables.

---

## Scripts, Tests & Local Fixture

### Frontend (`Frontend/`)

```bash
npm test         # Run Node unit tests (10 tests covering plans, validation, drafts, API client & assets)
npm run lint     # Run ESLint
npm run build    # Production build to Frontend/dist
npm run preview  # Preview the built bundle locally
```

With the Vite dev server running, you can also exercise the enquiry flow against mock responses (no real messages sent) at `/tests/enquiry.html`. See [Frontend/HANDOFF.md](Frontend/HANDOFF.md) for the synthetic test addresses.

### Backend (`Freelance-backend/`)

```bash
mvn -o -B test   # Runs MockMvc controller & Spring context tests (with cached dependencies and JDK 25)
```

---

## Deployment (Firebase Hosting)

Build the frontend and deploy `Frontend/dist` to the existing `muthu-freelance` site:

```bash
cd Frontend
npm run build
firebase deploy --only hosting --project muthu-freelance --non-interactive
```

Production URL: **[https://muthu-freelance.web.app](https://muthu-freelance.web.app)**

---

## Performance & Accessibility

- Respects `prefers-reduced-motion: reduce` globally in CSS and in JS (`ProjectsSection`, `useReveal`, cross-fading build cards).
- Progressive-enhancement scroll reveals stay visible when JS observers are unavailable or content is already in/above the viewport.
- Keyboard-accessible carousel (`ArrowLeft`, `ArrowRight`, `Home`, `End`), modal dialog focus return on `Escape`, descriptive `aria-label` / `aria-current` states, and `:focus-visible` outlines on interactive controls.
- Preloaded hero artwork (`computer.webp`), WebP compression across portfolio imagery, and `tabular-nums` on prices, counters, and step numbers.

---

## Contact & Author

**Muthukumaran** — Independent Web Designer & Full-Stack Developer (Tamil Nadu, India · IST, UTC+5:30)

- **Email:** [muthukumaran.freelance@gmail.com](mailto:muthukumaran.freelance@gmail.com)
- **Portfolio:** [muthukumaran-portfolio.web.app](https://muthukumaran-portfolio.web.app)
- **LinkedIn:** [linkedin.com/in/muthukumaranarc00](https://www.linkedin.com/in/muthukumaranarc00)
- **Instagram:** [@m.muthukumaran_55](https://www.instagram.com/m.muthukumaran_55)
- **WhatsApp:** [+91 86107 60407](https://wa.me/918610760407)
