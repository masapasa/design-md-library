---
version: alpha
name: "MongoDB"
description: "Design system of mongodb.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#fdfeec"
  surface: "#f3f5e6"
  inverse: "#001e2b"
  text: "#061621"
  muted: "#3d4f58"
  border: "#b8c4c2"
  primary: "#00ed64"
  on-primary: "#001e2b"
  accent-1: "#014e3d"
  accent-2: "#00d2ff"
  accent-3: "#e9ff99"
  accent-4: "#00684a"
typography:
  display:
    fontFamily: Söhne Condensed
    fontSize: 106.6px
    fontWeight: 700
    lineHeight: 0.9
    letterSpacing: -0.01em
  h2:
    fontFamily: Söhne Condensed
    fontSize: 24px
    fontWeight: 700
    lineHeight: 0.95
  h3:
    fontFamily: Söhne
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.6
  body:
    fontFamily: Söhne
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: Söhne
    fontSize: 14px
    fontWeight: 400
    lineHeight: 2.29
  nav:
    fontFamily: Söhne
    fontSize: 16px
    fontWeight: 400
    lineHeight: 2
  button:
    fontFamily: Söhne
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1
  phone:
    display:
      fontFamily: Söhne Condensed
      fontSize: 41px
      fontWeight: 700
      lineHeight: 0.9
    h3:
      fontFamily: Söhne
      fontSize: 18px
      fontWeight: 500
      lineHeight: 1.6
    body:
      fontFamily: Söhne
      fontSize: 14px
      fontWeight: 400
      lineHeight: 1.5
rounded:
  sm: 4px
  md: 16px
  lg: 48px
  full: 9999px
spacing:
  xs: 8px
  sm: 12px
  md: 16px
  lg: 20px
  xl: 32px
  2xl: 40px
  3xl: 64px
  gutter: 48px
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
    backgroundColor: "{colors.inverse}"
    height: 95px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    height: 50px
    padding: 16px 32px
  button-secondary:
    backgroundColor: "#172631"
    textColor: "{colors.border}"
    rounded: "{rounded.full}"
    height: 32px
    padding: 7px 14px
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: 24px
  panel:
    backgroundColor: "{colors.surface}"
  inverse-section:
    backgroundColor: "{colors.inverse}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
  highlight-1:
    backgroundColor: "{colors.accent-1}"
  highlight-2:
    backgroundColor: "{colors.accent-2}"
  highlight-3:
    backgroundColor: "{colors.accent-3}"
  highlight-4:
    backgroundColor: "{colors.accent-4}"
---

# MongoDB

## Overview

MongoDB has a light interface: cool near-black (#061621) text on cool off-white (#fdfeec), with vivid green (#00ed64) for actions. Headlines are set in Söhne Condensed, running text in Söhne.

Measured with StyleGrab on https://www.mongodb.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#fdfeec):** cool off-white, the page itself, about 40 % of the page. The site calls it `--color-black-10`.
- **Surface (#f3f5e6):** cool very light gray, panels and cards that sit on the page, about 6 % of the page. The site calls it `--color-background-surface-mist`.
- **Inverse (#001e2b):** navy, sections that switch to the opposite tone, about 30 % of the page. The site calls it `--color-background-shape-primary`.
- **Text (#061621):** cool near-black, headlines and running text. The site calls it `--mdb-br-ink`.
- **Muted (#3d4f58):** cool dark gray, secondary text, captions and labels.
- **Border (#b8c4c2):** cool light gray, hairlines between areas. The site calls it `--mdb-gray-2`.
- **Primary (#00ed64):** vivid green, the main button and other actions; text on it is #001e2b. The site calls it `--color-background-brand`.
- **Accent 1 (#014e3d):** deep green, an accent for highlights and illustrations. The site calls it `--color-green-70`.
- **Accent 2 (#00d2ff):** cyan, an accent for highlights and illustrations.
- **Accent 3 (#e9ff99):** yellow, an accent for highlights and illustrations. The site calls it `--color-green-20`.
- **Accent 4 (#00684a):** green, an accent for highlights and illustrations. The site calls it `--color-green-60`.

Largest gradient on the page: `radial-gradient(circle, rgb(6, 22, 33) 0%, rgb(6, 22, 33) 38%, rgba(0, 0, 0, 0) 72%)`.

## Typography

- **Söhne** for body text and navigation, weights 400, 500, 600 and 700. It is sold by Klim Type Foundry. Without a license use Inter, which is free on Google Fonts and looks similar.
- **MongoDB Value Serif** for small parts of the page, weight 400. Check its license before you use it.
- **Söhne Mono** for small parts of the page, weights 400 and 600. It is sold by Klim Type Foundry. Without a license use JetBrains Mono, which is free on Google Fonts and looks similar.
- **Söhne Condensed** for headings, weight 700. It is sold by Klim Type Foundry. Without a license use Inter, which is free on Google Fonts and looks similar.
- **Euclid Circular** for small parts of the page, weight 400. It is sold by Swiss Typefaces. Without a license use DM Sans, which is free on Google Fonts and looks similar.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Söhne Condensed | 106.6px | 700 | 0.9 | -0.01em | 41px |
| Section headline | Söhne Condensed | 24px | 700 | 0.95 | 0 | same |
| Card headline | Söhne | 20px | 500 | 1.6 | 0 | 18px |
| Running text | Söhne | 16px | 400 | 1.5 | 0 | 14px |
| Small text | Söhne | 14px | 400 | 2.29 | 0 | same |
| Navigation | Söhne | 16px | 400 | 2 | 0 | same |
| Buttons | Söhne | 16px | 500 | 1 | 0 | same |

## Layout

- Side margin 48px on large screens, 24px on phones.
- Sections have 64px of space above and below.
- Distances follow a 8px grid.
- Most used distances: 8px, 12px, 14px, 16px, 18px, 20px, 24px, 32px, 40px, 48px and 64px.
- The layout changes at 426px, 460px, 550px, 768px, 1024px and 1280px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 26px 44px rgba(0, 30, 43, 0.12), 0 7px 13px rgba(0, 0, 0, 0.13)`
- `0 7px 12px rgba(0, 0, 0, 0.13)`

## Shapes

- Buttons: 4px radius.
- Cards: 16px radius.
- Radii on the page: 4px, 16px, 48px and full.

## Motion

Links and buttons change state in `200ms ease`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #00ed64, text #001e2b, 4px radius, 50px high, border 1px solid #00684a, 16px weight 500; the page shows it on #061621.
- **Second button:** background #172631, text #b8c4c2, fully rounded, 32px high, 11px weight 600; the page shows it on #061621.
- **Card:** background #f3f5e6, 16px radius, 24px padding.
- **Navigation bar:** 95px high, background #001e2b, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #00ed64 for the main action on a screen.
- Do use the accents (#014e3d, #00d2ff, #e9ff99 and #00684a) in small areas only.
- Do keep headlines heavy (weight 700).
- Do round buttons by 4px, not more.
