# Ritvam AI Landing Page --- Frontend System Design

**Purpose:** Implementation plan for the landing-page assignment. This
is a frontend system design, not a backend architecture.

## 1. Goals

-   Introduce Ritvam AI and its four capabilities: Governance,
    Observability, Context Engineering, and Inference.
-   Speak to enterprise buyers: security leaders, compliance teams, and
    engineering leads.
-   Provide a clear conversion path such as **Request a demo**.
-   Support responsive layouts, light/dark themes, and at least one
    meaningful interactive feature.
-   Deliver a GitHub repository, README, and deployed website.

## 2. Recommended stack

  -----------------------------------------------------------------------
  Layer                   Choice                  Reason
  ----------------------- ----------------------- -----------------------
  UI framework            React                   Reusable component
                                                  architecture

  Build tool              Vite                    Fast setup and build

  Language                TypeScript              Clear component
                          (recommended) or        contracts
                          JavaScript              

  Styling                 CSS Modules / CSS with  Control over visual
                          variables               design

  Icons                   Lucide React            Consistent lightweight
                                                  icons

  Motion                  CSS transitions;        Subtle interactions
                          optional Framer Motion  

  Hosting                 Vercel, Netlify, or     Static frontend
                          GitHub Pages            deployment
  -----------------------------------------------------------------------

For this assignment, React + Vite + TypeScript + CSS is sufficient.
Avoid adding complex libraries without a clear benefit.

## 3. High-level architecture

``` mermaid
flowchart TD
  Visitor[Visitor / Browser] --> App[React Application]
  App --> Layout[Landing Page Layout]
  Layout --> Header[Header and Navigation]
  Layout --> Hero[Hero and Primary CTA]
  Layout --> Capabilities[Capability Cards]
  Layout --> Explorer[Interactive Capability Explorer]
  Layout --> Workflow[Product Workflow Visual]
  Layout --> Trust[Enterprise Value Section]
  Layout --> FinalCTA[Demo CTA / Form]
  Layout --> Footer[Footer]

  App --> ThemeState[Theme State]
  ThemeState --> Tokens[CSS Design Tokens]
  Tokens --> Layout

  Visitor --> ThemeToggle[Theme Toggle]
  ThemeToggle --> ThemeState
  Visitor --> CapabilitySelector[Capability Selector]
  CapabilitySelector --> Explorer
  Visitor --> DemoForm[Demo Form]
  DemoForm --> Validation[Client-side Validation]
  Validation --> Confirmation[Success State]
```

The page can be a static frontend. A backend is not required unless the
form should submit real leads. If it is frontend-only, show a prototype
confirmation and do not claim that the form sends data to a sales
system.

## 4. Page structure

1.  **Header:** Logo, navigation, theme toggle, Request a demo button.
2.  **Hero:** Enterprise-focused headline, supporting copy, primary CTA,
    secondary "Explore capabilities" CTA, and product visual.
3.  **Capabilities:** Four cards with concise descriptions and distinct
    visual cues.
4.  **Interactive capability explorer:** Tabs or selectable cards that
    update the detail panel.
5.  **Workflow / architecture visual:** Show how governance,
    observability, context, and inference relate.
6.  **Enterprise value:** Emphasize control, visibility, auditability,
    and deployment flexibility. Avoid unsupported claims.
7.  **Final CTA:** Demo request action or short form.
8.  **Footer:** Product/company links and verified contact details.

## 5. Suggested folder structure

``` text
ritvam-landing/
├── public/
│   └── assets/
├── src/
│   ├── components/
│   │   ├── Header/
│   │   ├── Button/
│   │   ├── ThemeToggle/
│   │   ├── CapabilityCard/
│   │   ├── CapabilityExplorer/
│   │   ├── ProductVisual/
│   │   ├── DemoRequestForm/
│   │   └── Footer/
│   ├── sections/
│   │   ├── HeroSection/
│   │   ├── CapabilitiesSection/
│   │   ├── WorkflowSection/
│   │   ├── TrustSection/
│   │   └── FinalCTASection/
│   ├── data/
│   │   └── capabilities.ts
│   ├── hooks/
│   │   └── useTheme.ts
│   ├── styles/
│   │   ├── tokens.css
│   │   └── global.css
│   ├── App.tsx
│   └── main.tsx
├── README.md
├── package.json
└── vite.config.ts
```

Keep capability content in a data file and render it through reusable
components. This avoids duplicated card markup.

## 6. Capability data model

``` ts
type Capability = {
  id: "governance" | "observability" | "context" | "inference";
  title: string;
  description: string;
  detail: string;
};

export const capabilities: Capability[] = [
  {
    id: "governance",
    title: "Governance",
    description: "Policy enforcement, approvals, access control, and audit trails.",
    detail: "Controls how AI agents and models operate.",
  },
  {
    id: "observability",
    title: "Observability",
    description: "Visibility into traces, usage, cost, and performance.",
    detail: "Helps teams understand activity across AI workloads.",
  },
  {
    id: "context",
    title: "Context Engineering",
    description: "Connect AI agents to internal knowledge and tools.",
    detail: "Provides agents with relevant organizational context.",
  },
  {
    id: "inference",
    title: "Inference",
    description: "Run models on hosted infrastructure or in a customer environment.",
    detail: "Supports deployment choices based on customer needs.",
  },
];
```

This wording is a summary of the assignment. Confirm final copy against
Ritvam's official product materials before publishing.

## 7. State and interactions

Use local React state; a global state library is unnecessary for one
landing page.

  ----------------------------------------------------------------------------
  Interaction             State                        Behavior
  ----------------------- ---------------------------- -----------------------
  Theme switch            `theme: "light" \| "dark"`   Changes theme tokens

  Capability explorer     `activeCapabilityId`         Updates selected
                                                       capability and details

  Mobile navigation       `isMenuOpen`                 Opens/closes mobile
                                                       menu

  Demo form               `formValues`, `errors`,      Validates and shows
                          `status`                     confirmation

  Optional FAQ            `openItemId`                 Expands/collapses an
                                                       answer
  ----------------------------------------------------------------------------

### Theme

-   Use CSS custom properties for backgrounds, text, borders, and accent
    colors.
-   Set a root attribute such as `data-theme="dark"` or
    `data-theme="light"`.
-   Provide an accessible toggle label and visible focus state.
-   Optionally initialize from system preference and persist the
    selection in `localStorage`.

### Demo form

A simple form can request name, work email, and company. Validate
required fields and email format, then show a success state. Clearly
label it as a prototype if it does not connect to a real endpoint.

## 8. Responsive design

Use mobile-first CSS with Grid and Flexbox.

-   **Mobile:** stacked hero, single-column cards, compact navigation,
    full-width CTA.
-   **Tablet:** two-column hero where appropriate, two-column card grid.
-   **Desktop:** spacious hero with product visual, four-card grid,
    centered content container.

Example breakpoints (adjust to content):

``` css
/* Base: mobile */
@media (min-width: 640px) { /* tablet */ }
@media (min-width: 900px) { /* desktop */ }
@media (min-width: 1200px) { /* wide desktop */ }
```

Avoid fixed page widths; use a max-width container and responsive side
padding.

## 9. Visual direction

-   **Mood:** calm, precise, credible, enterprise-grade.
-   **Colors:** charcoal/deep navy in dark mode; warm white/light gray
    in light mode.
-   **Accent:** restrained blue, cyan, or violet for highlights and data
    visuals.
-   **Typography:** modern sans-serif with a clear hierarchy.
-   **Visuals:** product UI mockups, traces, policy states,
    infrastructure diagrams.
-   **Motion:** subtle transitions; respect `prefers-reduced-motion`.

Avoid generic robot or brain imagery, excessive gradients, and
unsupported customer logos, certifications, statistics, or claims.

## 10. Accessibility, performance, and SEO

-   Use semantic landmarks and a single clear `h1`.
-   Ensure keyboard navigation and visible focus states.
-   Label inputs and controls; use descriptive button text.
-   Maintain contrast in both themes.
-   Add meaningful alt text to informative images.
-   Respect reduced-motion preferences.
-   Optimize images; use SVG for simple diagrams.
-   Avoid unnecessary dependencies and oversized animations.
-   Add a page title, meta description, and Open Graph metadata if time
    allows.

## 11. Implementation plan

1.  Review Ritvam's website and verify product terminology.
2.  Set up React + Vite and create design tokens.
3.  Build page shell, header, hero, and footer.
4.  Create capability data and reusable cards.
5.  Implement the capability explorer.
6.  Add theme switching and mobile navigation.
7.  Add the demo form and validation state.
8.  Test responsiveness, accessibility, and both themes.
9.  Write README with setup instructions and design trade-offs.
10. Deploy and verify the live URL and repository.

## 12. README trade-offs to explain

-   Why React + Vite and the styling approach were chosen.
-   How reusable components and capability data are organized.
-   How the interactive element uses state.
-   How theme switching works.
-   Which parts are prototypes versus real integrations.
-   Any time/performance/design compromises.

## 13. Definition of done

-   [ ] All four capabilities are represented accurately.
-   [ ] The page clearly targets enterprise buyers.
-   [ ] Mobile, tablet, and desktop layouts work.
-   [ ] Light and dark modes work.
-   [ ] At least one interaction has real state and a visible result.
-   [ ] Primary CTA is clear and functional.
-   [ ] No unsupported customer or performance claims.
-   [ ] README explains approach and trade-offs.
-   [ ] GitHub repository and deployed link are ready.
