---
version: alpha
name: "IKEA"
description: "Design system of ikea.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#fffefb"
  surface: "#dbefff"
  inverse: "#000000"
  text: "#111111"
  primary: "#111111"
  on-primary: "#ffffff"
  accent-1: "#390400"
  accent-2: "#3e5928"
  accent-3: "#0058a3"
  accent-4: "#541813"
  accent-5: "#ffdb00"
typography:
  display:
    fontFamily: Noto IKEA
    fontSize: 160px
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: -0.048em
  h2:
    fontFamily: Noto IKEA
    fontSize: 36.6px
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: -0.03em
  h3:
    fontFamily: Noto IKEA
    fontSize: 18.3px
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: -0.007em
  h4:
    fontFamily: Noto IKEA
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.5
  body:
    fontFamily: Noto IKEA
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.62
  small:
    fontFamily: Noto IKEA
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.57
  nav:
    fontFamily: Noto IKEA
    fontSize: 16px
    fontWeight: 400
  button:
    fontFamily: Noto IKEA
    fontSize: 14px
    fontWeight: 800
    lineHeight: 1.43
  phone:
    display:
      fontFamily: Noto IKEA
      fontSize: 48px
      fontWeight: 700
      lineHeight: 1.1
    h2:
      fontFamily: Noto IKEA
      fontSize: 24px
      fontWeight: 700
      lineHeight: 1.15
rounded:
  md: 8px
  full: 9999px
spacing:
  2xs: 4px
  xs: 8px
  sm: 10px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 40px
  3xl: 88px
  gutter: 24px
motion:
  state-change:
    duration: 200ms
    timingFunction: ease
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
  navigation:
    backgroundColor: "{colors.background}"
    height: 96px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 56px
    padding: 0 32px
  button-secondary:
    textColor: "{colors.text}"
    rounded: "{rounded.full}"
    height: 56px
    padding: 0 32px
  input:
    backgroundColor: "#ffffff"
    textColor: "{colors.inverse}"
    rounded: "{rounded.md}"
    height: 46px
    padding: 0 42px
  panel:
    backgroundColor: "{colors.surface}"
  inverse-section:
    backgroundColor: "{colors.inverse}"
  highlight-1:
    backgroundColor: "{colors.accent-1}"
  highlight-2:
    backgroundColor: "{colors.accent-2}"
  highlight-3:
    backgroundColor: "{colors.accent-3}"
  highlight-4:
    backgroundColor: "{colors.accent-4}"
  highlight-5:
    backgroundColor: "{colors.accent-5}"
---

# IKEA

## Overview

IKEA has a light interface: near-black (#111111) text on warm off-white (#fffefb). Actions are near-black (#111111), so color comes from pictures and small accents. Everything is set in Noto IKEA.

Measured with StyleGrab on https://www.ikea.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#fffefb):** warm off-white, the page itself, about 13 % of the page. The site calls it `--color-off-white`.
- **Surface (#dbefff):** cool very light gray, panels and cards that sit on the page, about 21 % of the page.
- **Inverse (#000000):** black, sections that switch to the opposite tone, about 14 % of the page. The site calls it `--footer-background-color-override`.
- **Text (#111111):** near-black, headlines and running text. The site calls it `--text-color`.
- **Primary (#111111):** near-black, the main button and other actions; text on it is #ffffff. The site calls it `--dark-onetrust`.
- **Accent 1 (#390400):** brown, an accent for highlights and illustrations.
- **Accent 2 (#3e5928):** lime green, an accent for highlights and illustrations.
- **Accent 3 (#0058a3):** blue, an accent for highlights and illustrations. The site calls it `--color-ikea-blue`.
- **Accent 4 (#541813):** deep red, an accent for highlights and illustrations.
- **Accent 5 (#ffdb00):** vivid yellow, an accent for highlights and illustrations. The site calls it `--color-ikea-yellow`.

## Typography

- **Noto IKEA** for headings, body text and navigation, weights 400, 700 and 800. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Noto IKEA | 160px | 700 | 1.1 | -0.048em | 48px |
| Section headline | Noto IKEA | 36.6px | 700 | 1.15 | -0.03em | 24px |
| Card headline | Noto IKEA | 18.3px | 700 | 1.15 | -0.007em | same |
| Small headline | Noto IKEA | 16px | 700 | 1.5 | 0 | same |
| Running text | Noto IKEA | 16px | 400 | 1.62 | 0 | same |
| Small text | Noto IKEA | 14px | 400 | 1.57 | 0 | same |
| Navigation | Noto IKEA | 16px | 400 | normal | 0 | same |
| Buttons | Noto IKEA | 14px | 800 | 1.43 | 0 | same |

## Layout

- Side margin 24px on large screens, 16px on phones.
- Sections have 150px of space above and below.
- Distances follow a 8px grid.
- Most used distances: 4px, 8px, 10px, 16px, 24px, 32px, 40px, 48px, 88px, 120px and 150px.
- The layout changes at 426px, 550px, 600px, 768px, 1025px and 1200px.

## Elevation & Depth

The design is flat: no drop shadows. Areas are separated by a change of background to #dbefff.

## Shapes

- Buttons: fully rounded.
- Text fields: 8px radius.
- Radii on the page: 8px and full.

## Motion

Links and buttons change state in `200ms ease`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #111111, text #ffffff, fully rounded, 56px high, 14px weight 800.
- **Second button:** no background, text #111111, fully rounded, 56px high, border 1px solid #111111, 14px weight 800.
- **Text field:** background #ffffff, 8px radius, 46px high.
- **Navigation bar:** 96px high, background #fffefb, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #111111 for the main action on a screen.
- Do use the accents (#390400, #3e5928, #0058a3, #541813 and #ffdb00) in small areas only.
- Do keep headlines heavy (weight 700).
- Do tighten large headlines (-0.048em); leave running text at normal spacing.
- Don't add drop shadows.
- Do make buttons fully rounded.
