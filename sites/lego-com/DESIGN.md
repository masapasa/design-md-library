---
version: alpha
name: "LEGO"
description: "Design system of lego.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#f2f2f2"
  inverse: "#141414"
  text: "#141414"
  muted: "#636363"
  border: "#f0f0f0"
  primary: "#f47d20"
  on-primary: "#000000"
  link: "#006db7"
  accent-1: "#004a2d"
  accent-2: "#ffd502"
  accent-3: "#bd0000"
typography:
  display:
    fontFamily: Cera Pro
    fontSize: 37.2px
    fontWeight: 700
    lineHeight: 1.35
  h2:
    fontFamily: Cera Pro
    fontSize: 29.8px
    fontWeight: 700
    lineHeight: 1.35
  h3:
    fontFamily: Cera Pro
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.5
  body:
    fontFamily: Cera Pro
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.62
    letterSpacing: 0.01em
  small:
    fontFamily: Cera Pro
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.75
    letterSpacing: 0.01em
  nav:
    fontFamily: Cera Pro
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.75
    letterSpacing: 0.01em
  button:
    fontFamily: Cera Pro
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.5
  phone:
    display:
      fontFamily: Cera Pro
      fontSize: 25.2px
      fontWeight: 700
      lineHeight: 1.35
    h2:
      fontFamily: Cera Pro
      fontSize: 22.1px
      fontWeight: 700
      lineHeight: 1.35
rounded:
  none: 0px
  sm: 4px
  md: 8px
  full: 9999px
spacing:
  xs: 4px
  sm: 7px
  md: 11px
  lg: 16px
  xl: 20px
  2xl: 32px
  3xl: 40px
  gutter: 32px
  container: 1376px
motion:
  state-change:
    duration: 500ms
    timingFunction: ease
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
  caption:
    textColor: "{colors.muted}"
    typography: "{typography.small}"
  link:
    textColor: "{colors.link}"
  navigation:
    backgroundColor: "{colors.accent-2}"
    height: 102px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 40px
    padding: 0 16px
  button-primary-hover:
    backgroundColor: "#c55600"
  button-secondary:
    backgroundColor: "#f0d9d9"
    textColor: "{colors.text}"
    rounded: "{rounded.full}"
    height: 40px
    padding: 0 16px
  card:
    backgroundColor: "{colors.background}"
    rounded: "{rounded.none}"
    padding: 8px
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
---

# LEGO

## Overview

LEGO has a light interface: near-black (#141414) text on white (#ffffff), with vivid orange (#f47d20) for actions. Everything is set in Cera Pro.

Measured with StyleGrab on https://www.lego.com/en-de on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 50 % of the page. The site calls it `--st-color-white`.
- **Surface (#f2f2f2):** very light gray, panels and cards that sit on the page, about 4 % of the page. The site calls it `--ds-color-action-secondary-enabled`.
- **Inverse (#141414):** near-black, sections that switch to the opposite tone, about 28 % of the page. The site calls it `--ds-color-core-off-black`.
- **Text (#141414):** near-black, headlines and running text. The site calls it `--ds-color-text-default`.
- **Muted (#636363):** dark gray, secondary text, captions and labels. The site calls it `--ds-color-text-subdued`.
- **Border (#f0f0f0):** very light gray, hairlines between areas.
- **Primary (#f47d20):** vivid orange, the main button and other actions; text on it is #000000. The site calls it `--ds-color-brand-bright-orange`.
- **Link (#006db7):** blue, links in running text.
- **Accent 1 (#004a2d):** deep green, an accent for highlights and illustrations. The site calls it `--ds-color-brand-earth-green`.
- **Accent 2 (#ffd502):** vivid yellow, an accent for highlights and illustrations. The site calls it `--st-color-yellow`.
- **Accent 3 (#bd0000):** vivid red, an accent for highlights and illustrations. The site calls it `--ds-color-core-red-1000`.

Largest gradient on the page: `linear-gradient(rgb(36, 36, 36) 90%, rgb(255, 255, 255) 10%)`.

## Typography

- **Cera Pro** for headings, body text and navigation, weights 400, 500 and 700. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Cera Pro | 37.2px | 700 | 1.35 | 0 | 25.2px |
| Section headline | Cera Pro | 29.8px | 700 | 1.35 | 0 | 22.1px |
| Card headline | Cera Pro | 16px | 500 | 1.5 | 0 | same |
| Running text | Cera Pro | 14px | 400 | 1.62 | 0.01em | same |
| Small text | Cera Pro | 12px | 400 | 1.75 | 0.01em | same |
| Navigation | Cera Pro | 12px | 500 | 1.75 | 0.01em | same |
| Buttons | Cera Pro | 16px | 500 | 1.5 | 0 | same |

## Layout

- Content is at most 1376px wide and centered.
- Side margin 32px on large screens, 12px on phones.
- Sections have 32px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 2px, 4px, 7px, 8px, 11px, 12px, 16px, 20px, 24px, 32px and 40px.
- The layout changes at 375px, 580px, 600px, 601px, 900px and 1200px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 2px 4px rgba(0, 0, 0, 0.54)`

## Shapes

- Buttons: fully rounded.
- Cards: square.
- Radii on the page: 4px, 8px and full.

## Motion

Links and buttons change state in `500ms ease`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #f47d20, text #000000, fully rounded, 40px high, 16px weight 500; on hover background #c55600.
- **Second button:** background #f0d9d9, text #141414, fully rounded, 40px high, 16px weight 500; the page shows it on a picture.
- **Card:** background #ffffff, square, border 1px solid #f0f0f0, 8px padding.
- **Navigation bar:** 102px high, background #ffd502, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #f47d20 for the main action on a screen.
- Do use the accents (#004a2d, #ffd502 and #bd0000) in small areas only.
- Do keep headlines heavy (weight 700).
- Do make buttons fully rounded.
