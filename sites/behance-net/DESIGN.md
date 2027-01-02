---
version: alpha
name: "Behance"
description: "Design system of behance.net, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#f9f9f9"
  inverse: "#191919"
  text: "#191919"
  border: "#e8e8e8"
  primary: "#0057ff"
  on-primary: "#ffffff"
typography:
  display:
    fontFamily: Acumin Pro
    fontSize: 80px
    fontWeight: 600
    lineHeight: 0.85
    letterSpacing: -0.05em
  h2:
    fontFamily: Acumin Pro
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: -0.02em
  body:
    fontFamily: Acumin Pro
    fontSize: 15px
    fontWeight: 700
    lineHeight: 1.2
  small:
    fontFamily: Acumin Pro
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.2
  nav:
    fontFamily: Acumin Pro
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.3
  button:
    fontFamily: Acumin Pro
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1
  phone:
    display:
      fontFamily: Acumin Pro
      fontSize: 60px
      fontWeight: 600
      lineHeight: 0.85
rounded:
  sm: 4px
  md: 6px
  full: 9999px
spacing:
  2xs: 4px
  xs: 6px
  sm: 8px
  md: 10px
  lg: 14px
  xl: 19px
  2xl: 24px
  3xl: 57px
  gutter: 24px
motion:
  state-change:
    duration: 200ms
    timingFunction: ease-in-out
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 40px
    padding: 0 28px
  button-primary-hover:
    backgroundColor: "#0056fc"
  button-secondary:
    backgroundColor: "#004be2"
    textColor: "{colors.background}"
    rounded: "{rounded.full}"
    height: 32px
    padding: 0 20px
  panel:
    backgroundColor: "{colors.surface}"
  inverse-section:
    backgroundColor: "{colors.inverse}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
---

# Behance

## Overview

Behance has a light interface: near-black (#191919) text on white (#ffffff), with vivid blue (#0057ff) for actions. Everything is set in Acumin Pro.

Measured with StyleGrab on https://www.behance.net/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 68 % of the page. The site calls it `--be-color-white`.
- **Surface (#f9f9f9):** off-white, panels and cards that sit on the page, about 3 % of the page. The site calls it `--be-bg-secondary`.
- **Inverse (#191919):** near-black, sections that switch to the opposite tone, about 25 % of the page. The site calls it `--be-color-grey-900`.
- **Text (#191919):** near-black, headlines and running text. The site calls it `--be-text-primary`.
- **Border (#e8e8e8):** very light gray, hairlines between areas. The site calls it `--be-border-primary`.
- **Primary (#0057ff):** vivid blue, the main button and other actions; text on it is #ffffff. The site calls it `--be-brand-color`.

Largest gradient on the page: `linear-gradient(182.14deg, rgb(245, 248, 255) 1.75%, rgb(255, 255, 255) 98.15%)`.

## Typography

- **Acumin Pro** for body text, navigation and headings, weights 400, 600 and 700. It is sold by Adobe. Without a license use Inter, which is free on Google Fonts and looks similar.
- **Adobe Clean** for small parts of the page, weight 700. It comes from Adobe Fonts.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Acumin Pro | 80px | 600 | 0.85 | -0.05em | 60px |
| Section headline | Acumin Pro | 20px | 400 | 1.5 | -0.02em | same |
| Running text | Acumin Pro | 15px | 700 | 1.2 | 0 | same |
| Small text | Acumin Pro | 12px | 400 | 1.2 | 0 | same |
| Navigation | Acumin Pro | 16px | 600 | 1.3 | 0 | same |
| Buttons | Acumin Pro | 16px | 600 | 1 | 0 | same |

## Layout

- Side margin 24px on large screens, 20px on phones.
- Sections have 57px of space above and below.
- Most used distances: 2px, 4px, 6px, 7px, 8px, 10px, 12px, 14px, 19px, 20px and 24px.
- The layout changes at 604px, 1024px, 1025px, 1079px, 1080px and 1091px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 1px 15px rgba(0, 87, 255, 0.1)`
- `0 1px 4px rgba(255, 255, 255, 0.05)`

## Shapes

- Buttons: fully rounded.
- Radii on the page: 4px, 6px and full.

## Motion

Links and buttons change state in `200ms ease-in-out`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #0057ff, text #ffffff, fully rounded, 40px high, 16px weight 600; on hover background #0056fc.
- **Second button:** background `linear-gradient(to right, rgb(1, 136, 253) 0%, rgb(0, 59, 255) 25%, rgb(0, 31, 170) 50%), #004be2`, text #ffffff, fully rounded, 32px high, 14px weight 600.

## Do's and Don'ts

- Do keep #0057ff for the main action on a screen.
- Don't add further colors: the page gets by with the ones above.
- Do keep headlines at weight 600, not bolder.
- Do tighten large headlines (-0.05em); leave running text at normal spacing.
- Do make buttons fully rounded.
