---
name: "Ritvam AI Enterprise Design System"
description: "Dark-mode enterprise AI infrastructure design system with deep navy surfaces, electric blue and violet accents, and precision technical typography."
---

## Overview

Ritvam AI is an enterprise AI governance and infrastructure control plane built for technology leaders, CISOs, compliance teams, and platform engineering organizations. The design system conveys architectural authority, cryptographic auditability, and zero-trust reliability—drawing inspiration from Linear, Vercel, Wiz, and Datadog.

The visual language pairs deep navy-charcoal surfaces with crisp, high-contrast typography, hairline structural borders, and restrained electric blue and violet accents that signify active data flows, policy enforcement, and model routing. Everything is engineered for clarity at scale—generous breathing room, realistic infrastructure telemetry, and zero decorative clutter.

## Colors

The palette supports both **dark mode** (default) and **light mode** via a theme toggle. Dark mode is anchored in a deep navy-charcoal canvas (`#0F131D`) with stepped neutral-navy container tiers (`#0A0E18` through `#313540`), while light mode pairs a crisp slate-white canvas (`#FAF8FF`) with pure white and soft-slate containers (`#FFFFFF` through `#DFE2F1`). Electric blue (`primary` / `primary-container`) signals active governance, routing, and primary actions, while violet (`secondary` / `secondary-container`) highlights context engineering and semantic guardrails.

```yaml
colors:
  primary-50: "#2573E6"
  primary-60: "#4D8EFF"
  secondary-50: "#8758F2"
  secondary-60: "#A078FF"
  success: "#6EE7B7"
  on-success: "#022C22"
  success-container: "#065F46"
  on-success-container: "#D1FAE5"
  light:
    primary: "#0058BE"
    on-primary: "#FFFFFF"
    primary-container: "#2170E4"
    on-primary-container: "#FEFCFF"
    secondary: "#6B38D4"
    on-secondary: "#FFFFFF"
    secondary-container: "#8455EF"
    on-secondary-container: "#FFFBFF"
    tertiary: "#924700"
    on-tertiary: "#FFFFFF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FAF8FF"
    on-background: "#171B26"
    surface: "#FAF8FF"
    surface-dim: "#D7D9E8"
    surface-bright: "#FAF8FF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F2F3FF"
    surface-container: "#EBEDFC"
    surface-container-high: "#E5E7F6"
    surface-container-highest: "#DFE2F1"
    on-surface: "#171B26"
    surface-variant: "#DEE2F2"
    on-surface-variant: "#424754"
    outline: "#727785"
    outline-variant: "#C2C6D6"
    inverse-surface: "#2C303B"
    inverse-on-surface: "#EEF0FF"
    inverse-primary: "#ADC6FF"
  dark:
    primary: "#ADC6FF"
    on-primary: "#002E6A"
    primary-container: "#4D8EFF"
    on-primary-container: "#001C46"
    secondary: "#D0BCFF"
    on-secondary: "#3C0091"
    secondary-container: "#571BC1"
    on-secondary-container: "#C4ABFF"
    tertiary: "#FFB786"
    on-tertiary: "#502400"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#0F131D"
    on-background: "#DFE2F1"
    surface: "#0F131D"
    surface-dim: "#0F131D"
    surface-bright: "#353944"
    surface-container-lowest: "#0A0E18"
    surface-container-low: "#171B26"
    surface-container: "#1C1F2A"
    surface-container-high: "#262A35"
    surface-container-highest: "#313540"
    on-surface: "#DFE2F1"
    surface-variant: "#424754"
    on-surface-variant: "#C2C6D6"
    outline: "#8C909F"
    outline-variant: "#424754"
    inverse-surface: "#DFE2F1"
    inverse-on-surface: "#2C303B"
    inverse-primary: "#005AC2"
```

## Typography

A three-family technical stack balances authoritative marketing presence with engineering precision:
- **Wix Madefor Display** (`headline` / `display`) delivers crisp geometric authority for hero headlines and section titles.
- **Instrument Sans** (`body` / `title` / `label`) provides neutral, high-legibility neo-grotesque proportions for body copy, feature descriptions, and UI controls.
- **Red Hat Mono** (`mono`) renders policy IDs, latency metrics, audit hashes, and architecture node labels with tabular alignment.

```yaml
typography:
  display-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 62px
    letterSpacing: -1.5px
  display-lg-mobile:
    fontFamily: "Wix Madefor Display"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.75px
  display-md:
    fontFamily: "Wix Madefor Display"
    fontSize: 44px
    fontWeight: 700
    lineHeight: 50px
    letterSpacing: -1.0px
  display-md-mobile:
    fontFamily: "Wix Madefor Display"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 44px
    letterSpacing: -0.75px
  headline-lg-mobile:
    fontFamily: "Wix Madefor Display"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.4px
  headline-md:
    fontFamily: "Wix Madefor Display"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -0.5px
  headline-sm:
    fontFamily: "Wix Madefor Display"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "Instrument Sans"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.2px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.15px
  title-sm:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.3px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.5px
  mono-md:
    fontFamily: "Red Hat Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "Red Hat Mono"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
```

## Layout & Spacing

The landing page uses a **Fixed-Max-Width Grid** (`1280px` max container) on desktop with a 12-column responsive structure that collapses cleanly to 2 columns on tablet (`768px`) and 1 column on mobile (`390px`). A strict `4px` / `8px` spacing scale maintains vertical rhythm, with generous `80px–96px` section padding on desktop and `48px` on mobile.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-lg: 80px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy is achieved through **Tonal Layering + Hairline Ghost Borders** rather than heavy drop shadows. Primary cards sit on `surface-container-low` (`#171B26`) or `surface-container` (`#1C1F2A`) with `1px` `outline-variant` (`#424754`) borders at subtle opacity. Interactive infrastructure diagrams use translucent glass-like panels (`surface-container/80` with `backdrop-blur-md`) and fine `1px` connecting lines in `primary-container` and `secondary-container` hues to depict data and policy flow.

## Shapes

Precision engineering geometry: buttons and interactive controls use `8px` (`DEFAULT`) to `10px` (`md`) corners, while infrastructure cards and diagram containers use `12px` (`lg`) to `16px` (`xl`) radii. Status pills and architecture badges use `full` (`9999px`) or `sm` (`4px`) for monospace tags.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 10px
  lg: 12px
  xl: 16px
  2xl: 20px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, deterministic, and restrained. Interactive controls respond within `120ms` (`state-change`), while hover elevations and panel transitions settle in `220ms` (`surface-enter`). No continuous pulsing or decorative looping animations are used; all motion respects `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of Voice:** Authoritative, architectural, and concrete. Speak to CISOs, VPs of Engineering, and compliance leads with verifiable precision ("Mandatory enforcement chokepoint", "Sub-12ms policy evaluation", "Immutable 7-year audit trail")—never generic AI hype ("Reimagine", "Elevate", "Seamlessly").
- **Capitalization:** Sentence case for section headlines and body copy; Title Case for navigation links, feature titles, and primary CTA buttons ("Request a Demo", "Explore Platform").
- **Numbers & Telemetry:** Always use `tabular-nums` and monospace styling (`font-mono`) for latencies, compliance scores, SLA percentages, and policy IDs.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
