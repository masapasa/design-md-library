---
version: alpha
name: "Cloudflare"
description: "Design system of cloudflare.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#ffefea"
  text: "#262626"
  muted: "#676767"
  border: "#f0f0f0"
  primary: "#ff5e1f"
  on-primary: "#ffffff"
  accent-1: "#6e60ee"
  accent-2: "#bf4c14"
  accent-3: "#ff8d60"
  dark:
    background: "#151414"
    surface: "#191817"
    inverse: "#ff5e1f"
    text: "#f0e3de"
    muted: "#aea5a2"
    border: "#302e2d"
    primary: "#fffbf5"
    on-primary: "#1f1f1f"
typography:
  display:
    fontFamily: STK Bureau Sans
    fontSize: 56px
    fontWeight: 500
    lineHeight: 0.99
    letterSpacing: -0.025em
  h2:
    fontFamily: STK Bureau Sans
    fontSize: 56px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: -0.025em
  h3:
    fontFamily: STK Bureau Sans
    fontSize: 32px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: -0.025em
  h4:
    fontFamily: STK Bureau Sans
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.025em
  body:
    fontFamily: STK Bureau Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: -0.002em
  small:
    fontFamily: STK Bureau Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: -0.01em
  nav:
    fontFamily: STK Bureau Sans
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.5
  button:
    fontFamily: STK Bureau Sans
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.5
  code:
    fontFamily: Apercu Mono
    fontSize: 13.6px
    fontWeight: 500
    lineHeight: 1.3
  phone:
    display:
      fontFamily: STK Bureau Sans
      fontSize: 40px
      fontWeight: 500
      lineHeight: 0.99
    h2:
      fontFamily: STK Bureau Sans
      fontSize: 32px
      fontWeight: 500
      lineHeight: 1
    h3:
      fontFamily: STK Bureau Sans
      fontSize: 20.8px
      fontWeight: 500
      lineHeight: 1
rounded:
  none: 0px
  sm: 1px
  md: 4px
  lg: 6px
  xl: 8px
  full: 9999px
spacing:
  2xs: 4px
  xs: 6px
  sm: 8px
  md: 10px
  lg: 16px
  xl: 24px
  2xl: 32px
  3xl: 40px
  gutter: 32px
  container: 954px
motion:
  state-change:
    duration: 200ms
    timingFunction: cubic-bezier(0.19, 1, 0.22, 1)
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
    height: 72px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "#ff7038"
    textColor: "{colors.background}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 50px
    padding: 12px 24px
  button-secondary:
    backgroundColor: "{colors.background}"
    textColor: "#1f1f1f"
    rounded: "{rounded.full}"
    height: 50px
    padding: 12px 24px
  card:
    backgroundColor: "{colors.background}"
    rounded: "{rounded.none}"
    padding: 24px
  panel:
    backgroundColor: "{colors.surface}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
  highlight-1:
    backgroundColor: "{colors.accent-1}"
  highlight-2:
    backgroundColor: "{colors.accent-2}"
  highlight-3:
    backgroundColor: "{colors.accent-3}"
  page-dark:
    backgroundColor: "{colors.dark.background}"
    textColor: "{colors.dark.text}"
  panel-dark:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.muted}"
  button-primary-dark:
    backgroundColor: "{colors.dark.primary}"
    textColor: "{colors.dark.on-primary}"
  divider-dark:
    backgroundColor: "{colors.dark.border}"
  inverse-section-dark:
    backgroundColor: "{colors.dark.inverse}"
---

# Cloudflare

## Overview

Cloudflare has a light interface: near-black (#262626) text on white (#ffffff), with vivid red-orange (#ff5e1f) for actions. Everything is set in STK Bureau Sans. There is a dark theme too, which follows the visitor's system setting.

Measured with StyleGrab on https://www.cloudflare.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 78 % of the page. The site calls it `--color-white`.
- **Surface (#ffefea):** warm very light gray, panels and cards that sit on the page, about 2 % of the page.
- **Text (#262626):** near-black, headlines and running text. The site calls it `--color-foreground-100`.
- **Muted (#676767):** dark gray, secondary text, captions and labels.
- **Border (#f0f0f0):** very light gray, hairlines between areas. The site calls it `--color-border-100`.
- **Primary (#ff5e1f):** vivid red-orange, the strongest color of the brand on this page; text on it is #ffffff. The site calls it `--color-accent-100`.
- **Accent 1 (#6e60ee):** vivid indigo, an accent for highlights and illustrations.
- **Accent 2 (#bf4c14):** red-orange, an accent for highlights and illustrations. The site calls it `--color-accent-muted`.
- **Accent 3 (#ff8d60):** red-orange, an accent for highlights and illustrations.

### Dark theme

- **Background (#151414):** near-black.
- **Surface (#191817):** near-black.
- **Inverse (#ff5e1f):** vivid red-orange.
- **Text (#f0e3de):** warm very light gray.
- **Muted (#aea5a2):** warm gray.
- **Border (#302e2d):** near-black.
- **Primary (#fffbf5):** warm off-white.

Largest gradient on the page: `linear-gradient(rgb(240, 240, 240) 50%, rgba(0, 0, 0, 0) 50%)`.

## Typography

- **STK Bureau Sans** for headings, body text and navigation, weights 400 and 500. Check its license before you use it.
- **Apercu Mono** for code, weights 400 and 500. It is sold by Colophon Foundry. Without a license use DM Mono, which is free on Google Fonts and looks similar.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | STK Bureau Sans | 56px | 500 | 0.99 | -0.025em | 40px |
| Section headline | STK Bureau Sans | 56px | 500 | 1 | -0.025em | 32px |
| Card headline | STK Bureau Sans | 32px | 500 | 1 | -0.025em | 20.8px |
| Small headline | STK Bureau Sans | 18px | 500 | 1.2 | -0.025em | same |
| Running text | STK Bureau Sans | 16px | 400 | 1.2 | -0.002em | same |
| Small text | STK Bureau Sans | 14px | 400 | 1.15 | -0.01em | same |
| Navigation | STK Bureau Sans | 16px | 500 | 1.5 | 0 | same |
| Buttons | STK Bureau Sans | 16px | 500 | 1.5 | 0 | same |
| Code | Apercu Mono | 13.6px | 500 | 1.3 | 0 | same |

## Layout

- Content is at most 954px wide and centered.
- Side margin 32px on large screens, 24px on phones.
- Sections have 32px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 2px, 4px, 6px, 8px, 10px, 12px, 16px, 24px, 32px, 40px and 48px.
- The layout changes at 426px, 550px, 640px, 768px, 1024px and 1280px.

## Elevation & Depth

Shadows in use, strongest first:

- `inset 1px 6px 6px rgba(255, 255, 255, 0.2), 0 4px 12px rgba(0, 0, 0, 0.02), 0 2px 12px rgba(0, 0, 0, 0.03)`
- `0 4px 60px rgba(255, 80, 10, 0.06), 0 2px 12px rgba(0, 0, 0, 0.03)`
- `0 4px 100px rgba(255, 80, 10, 0.1), 0 0 32px rgba(0, 0, 0, 0.02), 0 2px 12px rgba(0, 0, 0, 0.03)`

## Shapes

- Buttons: fully rounded.
- Cards: square.
- Radii on the page: 1px, 4px, 6px, 8px and full.

## Motion

Links and buttons change state in `200ms cubic-bezier(0.19, 1, 0.22, 1)`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #ff7038, text #ffffff, fully rounded, 50px high, border 1px solid #ff7f4c, 16px weight 500; the page shows it on #ff5e1f.
- **Second button:** background #ffffff, text #1f1f1f, fully rounded, 50px high, border 1px solid #ffffff, 16px weight 500; the page shows it on a picture; on the page's own background (#ffffff) it would not show, so turn it around there (background #1f1f1f, text #ffffff).
- **Card:** background #ffffff, square, border 1px solid #f0f0f0, 24px padding.
- **Navigation bar:** 72px high, background #ffffff, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #ff5e1f for the main action on a screen.
- Do use the accents (#6e60ee, #bf4c14 and #ff8d60) in small areas only.
- Do keep headlines at weight 500, not bolder.
- Do tighten large headlines (-0.025em); leave running text at normal spacing.
- Do make buttons fully rounded.
- Don't copy this one: main button (#ffffff on #ff7038) has a contrast of 2.75 : 1, below the 4.5 : 1 that WCAG AA asks for small text; with #cf4b0b as the background it would pass.
