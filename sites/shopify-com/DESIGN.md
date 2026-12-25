---
version: alpha
name: "Shopify"
description: "Design system of shopify.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#02090a"
  surface: "#041e18"
  text: "#ffffff"
  muted: "#9797a2"
  border: "#141414"
  primary: "#ffffff"
  on-primary: "#000000"
  link: "#9797a2"
  accent-1: "#36f4a4"
  accent-2: "#7126ff"
typography:
  display:
    fontFamily: Inter
    fontSize: 96px
    fontWeight: 300
    lineHeight: 1.08
    letterSpacing: -0.02em
  h2:
    fontFamily: Inter
    fontSize: 56px
    fontWeight: 330
    lineHeight: 1.08
    letterSpacing: -0.03em
  h3:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: 450
    lineHeight: 1.3
  body:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.4
  small:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 420
    lineHeight: 1.37
  nav:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 420
    lineHeight: 1.5
  button:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 550
    lineHeight: 1.56
  phone:
    display:
      fontFamily: Inter
      fontSize: 56px
      fontWeight: 300
      lineHeight: 1.08
    h2:
      fontFamily: Inter
      fontSize: 36px
      fontWeight: 330
      lineHeight: 1.08
    body:
      fontFamily: Inter
      fontSize: 16px
      fontWeight: 400
      lineHeight: 1.4
rounded:
  none: 0px
  sm: 4px
  md: 8px
  lg: 12px
  xl: 20px
  full: 9999px
spacing:
  2xs: 4px
  xs: 6px
  sm: 10px
  md: 16px
  lg: 20px
  xl: 32px
  2xl: 40px
  3xl: 64px
  gutter: 90px
motion:
  state-change:
    duration: 150ms
    timingFunction: cubic-bezier(0.4, 0, 0.2, 1)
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
    backgroundColor: "{colors.background}"
    height: 72px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 56px
    padding: 12px 24px
  button-secondary:
    backgroundColor: "#343850"
    textColor: "{colors.text}"
    rounded: "{rounded.sm}"
    height: 43px
    padding: 12px 16px
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.none}"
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

# Shopify

## Overview

Shopify has a dark interface: white (#ffffff) text on cool near-black (#02090a). Actions are white (#ffffff), so color comes from pictures and small accents. Everything is set in Inter.

Measured with StyleGrab on https://www.shopify.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#02090a):** cool near-black, the page itself, about 44 % of the page. The site calls it `--color-cool-gray-950`.
- **Surface (#041e18):** cool near-black, panels and cards that sit on the page, about 18 % of the page. The site calls it `--color-forest-green-950`.
- **Text (#ffffff):** white, headlines and running text. The site calls it `--color-white`.
- **Muted (#9797a2):** cool gray, secondary text, captions and labels.
- **Border (#141414):** near-black, hairlines between areas.
- **Primary (#ffffff):** white, the main button and other actions; text on it is #000000. The site calls it `--color-theme-content-cta-inverse`.
- **Link (#9797a2):** cool gray, links in running text.
- **Accent 1 (#36f4a4):** vivid green, an accent for highlights and illustrations. The site calls it `--color-mint-200`.
- **Accent 2 (#7126ff):** vivid violet, an accent for highlights and illustrations.

Largest gradient on the page: `radial-gradient(rgba(18, 96, 255, 0.35), rgba(0, 0, 0, 0) 50%, rgba(0, 0, 0, 0))`.

## Typography

- **Inter** for headings, body text and navigation, weights 300, 330, 400, 420, 450, 500, 550 and 600. It is free on Google Fonts.
- **System monospace** for small parts of the page, weight 400. The visitor's own system font.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Inter | 96px | 300 | 1.08 | -0.02em | 56px |
| Section headline | Inter | 56px | 330 | 1.08 | -0.03em | 36px |
| Card headline | Inter | 20px | 450 | 1.3 | 0 | same |
| Running text | Inter | 18px | 400 | 1.4 | 0 | 16px |
| Small text | Inter | 14px | 420 | 1.37 | 0 | same |
| Navigation | Inter | 16px | 420 | 1.5 | 0 | same |
| Buttons | Inter | 18px | 550 | 1.56 | 0 | same |

## Layout

- Side margin 90px on large screens, 24px on phones.
- Sections have 64px of space above and below.
- Most used distances: 4px, 6px, 10px, 11px, 12px, 16px, 20px, 24px, 32px, 40px and 64px.
- The layout changes at 340px, 640px, 900px, 1200px, 1420px and 1600px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 8px 8px rgba(0, 0, 0, 0.1), 0 4px 4px rgba(0, 0, 0, 0.1), 0 2px 2px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.03)`
- `inset 0 1px 0 rgba(64, 71, 77, 0.4), 0 1px 0 rgba(255, 255, 255, 0.08)`
- `0 25px 50px -12px rgba(0, 0, 0, 0.25)`

## Shapes

- Buttons: fully rounded.
- Cards: square.
- Radii on the page: 4px, 8px, 12px, 20px and full.

## Motion

Links and buttons change state in `150ms cubic-bezier(0.4, 0, 0.2, 1)`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #ffffff, text #000000, fully rounded, 56px high, 18px weight 550; the page shows it on a picture.
- **Second button:** background #343850, text #ffffff, 4px radius, 43px high, 14px weight 420; the page shows it on #010624.
- **Card:** background #041e18, square, border 1px solid #11352d.
- **Navigation bar:** 72px high, background #02090a, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #ffffff for the main action on a screen.
- Do use the accents (#36f4a4 and #7126ff) in small areas only.
- Don't set headlines in bold: the main headline has weight 300.
- Do tighten large headlines (-0.02em); leave running text at normal spacing.
- Do make buttons fully rounded.
