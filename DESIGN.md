---
name: Raihan Hamdani Portfolio — Crimson Editorial Poster
description: Dark obsidian and crimson magazine-poster visual system built around a layered studio portrait Hero, native modal multi-screen inspection, and a 1px hairline Swiss bento grid.
colors:
  void-bg: "#070708"
  surface-grid: "#0D0D10"
  surface-elevated: "#141418"
  primary-crimson: "#C8161C"
  primary-crimson-hover: "#DC2026"
  crimson-deep: "#7A0B0F"
  crimson-text: "#F24A4F"
  ink-primary: "#F4F3F0"
  ink-secondary: "#A4A19B"
  ink-muted: "#76736D"
  hairline-border: "#222226"
typography:
  display:
    fontFamily: "Bebas Neue, Impact, sans-serif"
    fontSize: "clamp(4.9rem, 22.5vw, 17.25rem)"
    fontWeight: 400
    lineHeight: 0.82
    letterSpacing: "0.015em"
  script:
    fontFamily: "Sacramento, cursive"
    fontSize: "2.35rem"
    fontWeight: 400
    lineHeight: 1
  body:
    fontFamily: "Montserrat Variable, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  mono:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    letterSpacing: "0.08em"
rounded:
  none: "0px"
  xs: "2px"
  sm: "3px"
  pill: "9999px"
spacing:
  xs: "6px"
  sm: "12px"
  md: "24px"
  lg: "48px"
components:
  button-primary:
    backgroundColor: "{colors.primary-crimson}"
    textColor: "#ffffff"
    rounded: "{rounded.sm}"
    padding: "10px 20px"
  button-primary-hover:
    backgroundColor: "{colors.primary-crimson-hover}"
  button-secondary:
    backgroundColor: "{colors.surface-grid}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.sm}"
    padding: "10px 16px"
---

# Design System: Raihan Hamdani Portfolio

## Overview

**Creative North Star: "The Obsidian Engineer Poster"**

This system anchors a technical portfolio in editorial magazine poster restraint: a pitch obsidian void ground paired with a single monumental crimson poster display voice, studio cutout portraiture overlapping type, and structural `1px` Swiss hairline dividers. Decorative chrome, generic floating pills, and stock eyebrow tags are intentionally stripped so shipped production projects and factual engineering metrics carry hierarchy.

**Key Characteristics:**
- Layered studio alpha-matte portrait (`raihan-cutout.png`) overlapping monumental edge-to-edge `Bebas Neue` backdrop typography.
- Single cohesive obsidian canvas (`#070708` / `#0D0D10`) partitioned strictly with `1px` hairline grid rules.
- Native HTML `<dialog closedby="any">` top-layer inspector preserving multi-screen desktop and mobile screenshots without cluttering the editorial grid.

## Colors

High-contrast dark editorial palette dividing decorative poster crimson from AA-compliant small crimson text.

### Primary
- **Poster Crimson** (`#C8161C`, hover `#DC2026`, deep `#7A0B0F`): Reserved for monumental backdrop lettering (`PORTFOLIO`), primary CTAs, active tabs, and the full-bleed quote statement panel.
- **Accessible Coral-Crimson** (`#F24A4F`): High-luminance accent calibrated for small labels, project indices (`01`–`05`), timeline dates, focus rings, and interactive hovers against `#070708`.

### Neutral
- **Obsidian Void** (`#070708`): Primary viewport canvas and modal ground.
- **Grid Surface** (`#0D0D10`): Bento cells, header strip, and showcase cards.
- **Paper Ink** (`#F4F3F0`), **Stone Secondary** (`#A4A19B`), **Muted Stone** (`#76736D`): Crisp typographic hierarchy replacing stark `#FFFFFF` glare.

**The Dual-Crimson Contrast Rule.** Never use `#C8161C` directly on `#070708` for body-sized text or labels under `18px`; always route small crimson typography through `#F24A4F`.

## Typography

**Display Font:** `Bebas Neue` (condensed uppercase poster authority)
**Script Accent:** `Sacramento` (personal signature & greeting accent only)
**Body Font:** `Montserrat Variable` (self-hosted `.woff2`)
**Data / Meta Font:** `JetBrains Mono` (strictly for versions, metrics, dates, tags)

**Character:** Tall condensed display headlines minimize horizontal expansion and clipping across mobile and wide viewports, balanced by restrained geometric sans copy (`max-width <= 68ch`).

### Hierarchy
- **Poster Backdrop** (`4.9rem–17.25rem`, line-height `0.82`): Edge-to-edge Hero watermark (`PORTFOLIO`).
- **Display Heading** (`2.25rem–4.85rem`, line-height `0.86–0.92`): Section titles and name lockup.
- **Body** (`0.75rem–0.875rem`, line-height `1.5`): Technical descriptions using `text-wrap: pretty`.
- **Meta / Tabular** (`0.625rem–0.75rem`, `tabular-nums`): Years, transaction counts, screen indices.

## Layout

Unified `max-w-7xl` container with `1px` bordered multi-column grids:
- **Desktop (`>= 1024px`)**: 12-column poster overlay Hero (`4 / 4 spacer / 4`), 3-column `Selected Projects` magazine grid with expandable `All Works (5)` filter strip, and 12-column `Experience / Process / Statement` bento ledger (`4 / 4 / 4`).
- **Mobile (`< 768px`)**: Vertically stacked Hero with portrait fade positioned clearly above identity copy, horizontal card stack, and `scroll-mt-16` anchor clearance below the `56px` sticky header.

## Elevation & Depth

Surfaces remain flat at rest. Hierarchy comes from tonal surface steps (`#070708` void vs `#0D0D10` bento panels) and `1px` borders rather than heavy drop shadows. Only `<dialog>` modals and portrait cutouts use soft ambient depth shadows.

## Shapes

Sharp industrial corner radii (`2px` badges/tiles, `3px` buttons/frames, `4px` modal dialog) combined with hairline `1px` dividers and circular outlined timeline nodes (`rounded-full`) for sequential process steps.

## Components

- **Sticky Editorial Header (`Navbar.jsx`)**: `56px` top bar with `2px` crimson scroll progress indicator, role identity, inline section links, and primary `Resume` CTA.
- **Layered Poster Hero (`Hero.jsx`)**: Top-aligned crimson `PORTFOLIO` word, transparent cutout portrait fading cleanly into `#070708`, script greeting, and real quantitative stats.
- **Selected Projects Grid & Native Case Modal (`Projects.jsx`, `ProjectCaseModal.jsx`)**: Responsive Swiper horizontal deck (`1 / 2 / 3` slides across viewports) showcasing all 5 production systems with stack tabs, live arrows, and progress bullets; clicking opens a `<dialog closedby="any">` modal hosting a Swiper-powered desktop/mobile `ProjectScreenCarousel`.
- **Experience & Process Bento (`ExperienceBento.jsx`)**: 3-column ledger covering Work Chronology + Core Stack boxes, self-centered vertical 5-step Work Process timeline, and full-height crimson panel pairing QS. Ar-Ra'd: 11 with a personal ikhtiar & itqan reflection.

## Do's and Don'ts

### Do:
- **Do** derive real transparent alpha mattes for layered typography compositions instead of geometric CSS masks.
- **Do** preserve `overscroll-behavior: contain` on both `dialog:modal` and `dialog::backdrop` with `closedby="any"` + pointer light-dismiss fallback.
- **Do** gate all spatial motion behind `@media (prefers-reduced-motion: no-preference)` and keep visible Pause controls on marquee strips (WCAG 2.2.2).

### Don't:
- **Don't** place tracked uppercase eyebrow kickers above section headings.
- **Don't** fabricate client/project statistics or UI/UX designer filler copy.
- **Don't** nest `<a>` elements inside `<button>` showcase cards.
