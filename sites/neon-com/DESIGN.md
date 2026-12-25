---
version: alpha
name: "Neon"
description: "Design system of neon.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#000000"
  inverse: "#e4f1eb"
  text: "#ffffff"
  muted: "#797d86"
  border: "#0d0d0d"
  primary: "#ffffff"
  on-primary: "#1a1a1a"
typography:
  display:
    fontFamily: Inter
    fontSize: 56px
    fontWeight: 400
    lineHeight: 1.13
    letterSpacing: -0.04em
  h2:
    fontFamily: Inter
    fontSize: 44px
    fontWeight: 400
    lineHeight: 1.13
    letterSpacing: -0.04em
  h3:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: 400
    lineHeight: 1.13
    letterSpacing: -0.04em
  body:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: -0.02em
  small:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: -0.02em
  nav:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: -0.01em
  button:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: -0.02em
  phone:
    display:
      fontFamily: Inter
      fontSize: 32px
      fontWeight: 400
      lineHeight: 1.13
    h2:
      fontFamily: Inter
      fontSize: 28px
      fontWeight: 400
      lineHeight: 1.13
    h3:
      fontFamily: Inter
      fontSize: 24px
      fontWeight: 400
      lineHeight: 1.13
    body:
      fontFamily: Inter
      fontSize: 16px
      fontWeight: 400
      lineHeight: 1.25
rounded:
  none: 0px
  sm: 6px
  md: 10px
  full: 9999px
spacing:
  2xs: 4px
  xs: 6px
  sm: 8px
  md: 10px
  lg: 14px
  xl: 20px
  2xl: 28px
  3xl: 48px
  gutter: 32px
motion:
  state-change:
    duration: 200ms
    timingFunction: cubic-bezier(0.4, 0, 0.2, 1)
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
  caption:
    textColor: "{colors.muted}"
    typography: "{typography.small}"
  navigation:
    backgroundColor: "{colors.background}"
    height: 64px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 44px
    padding: 0 28px
  button-secondary:
    textColor: "{colors.text}"
    rounded: "{rounded.full}"
    height: 44px
    padding: 0 28px
  card:
    backgroundColor: "{colors.background}"
    rounded: "{rounded.none}"
    padding: 32px
  inverse-section:
    backgroundColor: "{colors.inverse}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
---

# Neon

## Overview

Neon has a dark interface: white (#ffffff) text on black (#000000). Actions are white (#ffffff), so color comes from pictures and small accents. Everything is set in Inter.

Measured with StyleGrab on https://neon.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#000000):** black, the page itself, about 56 % of the page. The site calls it `--error-tooltip-bg`.
- **Inverse (#e4f1eb):** cool very light gray, sections that switch to the opposite tone, about 12 % of the page.
- **Text (#ffffff):** white, headlines and running text. The site calls it `--shiki-token-embed`.
- **Muted (#797d86):** cool gray, secondary text, captions and labels. The site calls it `--shiki-token-comment`.
- **Border (#0d0d0d):** near-black, hairlines between areas.
- **Primary (#ffffff):** white, the main button and other actions; text on it is #1a1a1a. The site calls it `--shiki-token-embed`.

Largest gradient on the page: `repeating-linear-gradient(rgb(0, 0, 0) 0px, rgb(0, 0, 0) 0.9px, rgba(0, 0, 0, 0) 0.9px, rgba(0, 0, 0, 0) 3px)`.

## Typography

- **Inter** for headings, body text and navigation, weights 400 and 500. It is free on Google Fonts.
- **Geist Mono** for small parts of the page, weights 400, 500 and 600. It is free on Google Fonts.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Inter | 56px | 400 | 1.13 | -0.04em | 32px |
| Section headline | Inter | 44px | 400 | 1.13 | -0.04em | 28px |
| Card headline | Inter | 36px | 400 | 1.13 | -0.04em | 24px |
| Running text | Inter | 18px | 400 | 1.25 | -0.02em | 16px |
| Small text | Inter | 16px | 400 | 1.25 | -0.02em | same |
| Navigation | Inter | 15px | 400 | 1.5 | -0.01em | same |
| Buttons | Inter | 16px | 500 | 1 | -0.02em | same |

## Layout

- Side margin 32px on large screens, 20px on phones.
- Sections have 96px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 4px, 6px, 8px, 10px, 12px, 14px, 16px, 20px, 28px, 32px and 48px.
- The layout changes at 360px, 601px, 768px, 901px, 1101px and 1200px.

## Elevation & Depth

The design is flat: no drop shadows. Areas are separated by hairlines in #0d0d0d.

## Shapes

- Buttons: fully rounded.
- Cards: square.
- Radii on the page: 6px, 10px and full.

## Motion

Links and buttons change state in `200ms cubic-bezier(0.4, 0, 0.2, 1)`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #ffffff, text #1a1a1a, fully rounded, 44px high, 16px weight 500.
- **Second button:** no background, text #ffffff, fully rounded, 44px high, border 1px solid #61646b, 16px weight 400.
- **Card:** background #000000, square, border 1px solid #242628, 32px padding.
- **Navigation bar:** 64px high, background #000000, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #ffffff for the main action on a screen.
- Don't add further colors: the page gets by with the ones above.
- Don't set headlines in bold: the main headline has weight 400.
- Do tighten large headlines (-0.04em); leave running text at normal spacing.
- Don't add drop shadows.
- Do make buttons fully rounded.
