# Ritvam AI — Enterprise Landing Page

Frontend implementation of the **Ritvam AI** enterprise landing page (`ritvam.ai`), built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS** using the design system and layouts exported via Google Stitch.

---

## Overview & Capabilities

The application introduces Ritvam AI as the governed control plane for enterprise AI across four core infrastructure pillars:

1. **Governance** — Policy enforcement, approvals, access control, fail-closed guardrails, and immutable audit trails.
2. **Observability** — Real-time traces, token usage, cost attribution, and P99 latency monitoring.
3. **Context Engineering** — Permission-aware RAG and knowledge graph grounding with row-level ACL filtering.
4. **Inference** — Unified OpenAI-compatible gateway supporting hosted frontier APIs, private VPC deployments, and air-gapped on-premises compute.

---

## Tech Stack & Design Trade-offs

| Layer | Choice | Rationale |
| :--- | :--- | :--- |
| **Framework** | React 19 + TypeScript | Typed component contracts (`Capability`, `SdkExample`, `CaseStudy`, `FaqItem`) and clean local state management without needing a global store like Redux. |
| **Build Tool** | Vite | Fast HMR during development and optimized static bundle output for Vercel, Netlify, or GitHub Pages. |
| **Styling** | Tailwind CSS + CSS Custom Properties (`src/styles/tokens.css`) | Preserves 1:1 token fidelity with the Stitch design system (`light-*` and `dark-*` surface tiers, typography scale, spacing) while exposing semantic CSS variables under `[data-theme="dark" | "light"]`. |
| **Icons** | `lucide-react` + inline technical SVGs | Replaces external icon font CDNs with tree-shaken SVGs for faster first paint and reliable offline/static rendering. |
| **Routing & Code Splitting** | Client-side History API routing (`/`, `/platform`, `/solutions`, `/architecture`, `/security`, `/login`, `/signup`) + `React.lazy()` / `<Suspense>` | Keeps the primary landing page fast and self-contained while lazy-loading secondary views, auth routes, and the demo modal into separate Vite chunks. |

### Prototypes vs. Production Integrations

- **Interactive Capability Explorer (`CapabilitiesSection.tsx`):** Uses local React state (`activeId`) to update the live pillar inspector panel with architecture summaries and telemetry.
- **SDK Quickstart & Copy (`ArchitectureSection.tsx`):** Uses local tab state and the browser Clipboard API (`navigator.clipboard.writeText`).
- **Industry Filter (`UseCasesView.tsx`):** Filters case studies dynamically by industry (`BFSI`, `Legal & Risk`, `Platform Engineering`, `Healthcare & Security`).
- **Demo Request Modal (`DemoRequestModal.tsx`):** Performs client-side validation (required fields and email format) and displays a **prototype confirmation state**. No backend endpoint or external CRM is connected.
- **Customer Auth & Google OAuth (`AuthView.tsx`):** Provides dedicated `/login` and `/signup` routes with client-side validation, password strength checks, honeypot protection, and a **Google OAuth 2.0 consent flow preview** (set `VITE_GOOGLE_CLIENT_ID` or wire Supabase/Auth0 to persist sessions).

---

## Project Structure

```text
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── vite.config.ts
├── design/
│   ├── docs/                        # Assignment brief & frontend system design
│   └── stitch-mockups/              # Original Stitch HTML mockups & DESIGN.md spec
└── src/
    ├── App.tsx                      # Root layout & view switcher
    ├── main.tsx                     # Application entry point
    ├── styles/
    │   ├── tokens.css               # Light/dark CSS custom properties
    │   └── global.css               # Tailwind directives & reduced-motion grid/flow styles
    ├── hooks/
    │   ├── useAuth.ts               # Tab-scoped customer auth session state & Sign Out helper
    │   └── useTheme.ts              # Light/dark toggle with localStorage & system preference
    ├── data/
    │   ├── capabilities.ts          # Four core capability definitions
    │   ├── siteContent.ts           # Security pillars, SDK snippets, landing use cases, FAQ
    │   └── pagesData.ts             # Security matrix & filterable case studies
    ├── components/
    │   ├── Header.tsx               # Sticky nav, theme toggle, mobile drawer
    │   ├── HeroSection.tsx          # Value proposition, CTAs, 4-layer live topology visual
    │   ├── CapabilitiesSection.tsx  # 2x2 capability grid & interactive inspector
    │   ├── CapabilityIllustrations.tsx
    │   ├── SecuritySection.tsx      # CISO posture summary & audit log snippet
    │   ├── ArchitectureSection.tsx  # 3-tier architecture diagram & SDK quickstart tabs
    │   ├── UseCasesSection.tsx      # Industry cards
    │   ├── FaqSection.tsx           # Accessible FAQ accordion
    │   ├── FinalCtaSection.tsx      # Conversion banner
    │   ├── DemoRequestModal.tsx     # Validated prototype demo form modal
    │   ├── Footer.tsx               # Navigation & company links
    │   └── BrandMark.tsx            # Inline SVG brand logo
    └── pages/
        ├── ArchitectureView.tsx
        ├── AuthView.tsx
        ├── PlatformView.tsx
        ├── SecurityComplianceView.tsx
        └── UseCasesView.tsx
```

---

## Local Development & Build

```bash
# 1. Install dependencies
npm install

# 2. Start local dev server
npm run dev

# 3. Type-check and build for production
npm run build

# 4. Preview production build locally
npm run preview
```

---

## Deployment

The production output in `dist/` is a static site and can be deployed directly to **Vercel**, **Netlify**, or **GitHub Pages**:

- **Build Command:** `npm run build`
- **Output Directory:** `dist`

