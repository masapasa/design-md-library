---
version: alpha
name: "Replit"
description: "Design system of Replit.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#faf6f1"
  surface: "#ffffff"
  text: "#312e2e"
  muted: "#6f6c6a"
  border: "#dcdcdc"
  primary: "#ff3c00"
  on-primary: "#ffffff"
  accent-1: "#ffb199"
  accent-2: "#ff764d"
typography:
  display:
    fontFamily: ABC Diatype
    fontSize: 64px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: -0.06em
  h2:
    fontFamily: ABC Diatype
    fontSize: 32px
    fontWeight: 460
    lineHeight: 1.25
  h3:
    fontFamily: ABC Diatype
    fontSize: 28px
    fontWeight: 400
    lineHeight: 0.83
    letterSpacing: -0.04em
  body:
    fontFamily: ABC Diatype
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: -0.02em
  small:
    fontFamily: ABC Diatype
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.71
  nav:
    fontFamily: ABC Diatype
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.43
  button:
    fontFamily: ABC Diatype
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.43
    letterSpacing: -0.02em
  phone:
    display:
      fontFamily: ABC Diatype
      fontSize: 32px
      fontWeight: 400
      lineHeight: 1
    h3:
      fontFamily: ABC Diatype
      fontSize: 22px
      fontWeight: 400
      lineHeight: 0.83
rounded:
  sm: 6px
  md: 8px
  lg: 16px
  xl: 24px
  full: 9999px
spacing:
  2xs: 4px
  xs: 8px
  sm: 10px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 40px
  3xl: 64px
  gutter: 16px
motion:
  state-change:
    duration: 200ms
    timingFunction: ease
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
    height: 80px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    height: 38px
    padding: 8px 12px
  button-secondary:
    textColor: "#3a3a3a"
    rounded: "{rounded.lg}"
    height: 48px
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.xl}"
    padding: 40px
  panel:
    backgroundColor: "{colors.surface}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
  highlight-1:
    backgroundColor: "{colors.accent-1}"
  highlight-2:
    backgroundColor: "{colors.accent-2}"
---

# Replit

## Overview

Replit has a light interface: warm near-black (#312e2e) text on warm off-white (#faf6f1), with vivid red-orange (#ff3c00) for actions. Everything is set in ABC Diatype.

Measured with StyleGrab on https://Replit.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#faf6f1):** warm off-white, the page itself, about 65 % of the page. The site calls it `--brand-off-white-surface-color-100`.
- **Surface (#ffffff):** white, panels and cards that sit on the page, about 17 % of the page. The site calls it `--surface-background`.
- **Text (#312e2e):** warm near-black, headlines and running text.
- **Muted (#6f6c6a):** warm dark gray, secondary text, captions and labels.
- **Border (#dcdcdc):** light gray, hairlines between areas. The site calls it `--default-surface-color-700`.
- **Primary (#ff3c00):** vivid red-orange, the main button and other actions; text on it is #ffffff. The site calls it `--background-color-brand`.
- **Accent 1 (#ffb199):** red-orange, an accent for highlights and illustrations. The site calls it `--brand-text-color-1300`.
- **Accent 2 (#ff764d):** vivid red-orange, an accent for highlights and illustrations.

Largest gradient on the page: `linear-gradient(rgba(0, 0, 0, 0) 0%, rgb(243, 242, 238) 74%)`.

## Typography

- **ABC Diatype** for headings, body text and navigation, weights 400, 450, 460, 500 and 600. It is sold by Dinamo. Without a license use Inter, which is free on Google Fonts and looks similar.
- **ABC Diatype Mono** for small parts of the page, weight 500. It is sold by Dinamo. Without a license use IBM Plex Mono, which is free on Google Fonts and looks similar.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | ABC Diatype | 64px | 400 | 1 | -0.06em | 32px |
| Section headline | ABC Diatype | 32px | 460 | 1.25 | 0 | same |
| Card headline | ABC Diatype | 28px | 400 | 0.83 | -0.04em | 22px |
| Running text | ABC Diatype | 16px | 400 | 1.1 | -0.02em | same |
| Small text | ABC Diatype | 14px | 400 | 1.71 | 0 | same |
| Navigation | ABC Diatype | 14px | 400 | 1.43 | 0 | same |
| Buttons | ABC Diatype | 14px | 500 | 1.43 | -0.02em | same |

## Layout

- Side margin 16px.
- Sections have 64px of space above and below.
- Distances follow a 8px grid.
- Most used distances: 2px, 4px, 8px, 10px, 12px, 16px, 17px, 24px, 32px, 40px and 48px.
- The layout changes at 480px, 512px, 640px, 768px, 1024px and 1280px.

## Elevation & Depth

Shadows in use, strongest first:

- `inset 0 0 0 1px #dcdcdc, 0 1px 2px rgba(0, 0, 0, 0.02)`

## Shapes

- Buttons: 8px radius.
- Cards: 24px radius.
- Radii on the page: 6px, 8px, 16px, 24px and full.

## Motion

Links and buttons change state in `200ms ease`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #ff3c00, text #ffffff, 8px radius, 38px high, 14px weight 500.
- **Second button:** no background, text #3a3a3a, 16px radius, 48px high, border 1px solid #dcdcdc, 12px weight 400.
- **Card:** background #ffffff, 24px radius, 40px padding.
- **Navigation bar:** 80px high, background #faf6f1, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #ff3c00 for the main action on a screen.
- Do use the accents (#ffb199 and #ff764d) in small areas only.
- Don't set headlines in bold: the main headline has weight 400.
- Do tighten large headlines (-0.06em); leave running text at normal spacing.
- Do round buttons by 8px, not more.
- Don't copy this one: main button (#ffffff on #ff3c00) has a contrast of 3.56 : 1, below the 4.5 : 1 that WCAG AA asks for small text; with #de3300 as the background it would pass.
