---
version: alpha
name: "JetBrains"
description: "Design system of jetbrains.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#000000"
  text: "#ffffff"
  muted: "#808080"
  border: "#333333"
  primary: "#ffffff"
  on-primary: "#19191c"
  accent-1: "#6b57ff"
  accent-2: "#00d886"
  accent-3: "#089e8c"
typography:
  display:
    fontFamily: JetBrains Modul
    fontSize: 44px
    fontWeight: 250
    lineHeight: 1
  h2:
    fontFamily: JetBrains Sans
    fontSize: 35px
    fontWeight: 600
    lineHeight: 1.2
  h4:
    fontFamily: JetBrains Sans
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.4
  body:
    fontFamily: JetBrains Sans
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.4
  small:
    fontFamily: JetBrains Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0.002em
  nav:
    fontFamily: JetBrains Sans
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.4
  button:
    fontFamily: JetBrains Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0.002em
  phone:
    display:
      fontFamily: JetBrains Modul
      fontSize: 32px
      fontWeight: 250
      lineHeight: 1
    h2:
      fontFamily: JetBrains Sans
      fontSize: 28px
      fontWeight: 600
      lineHeight: 1.2
rounded:
  sm: 4px
  md: 6px
  lg: 8px
  xl: 16px
  full: 9999px
spacing:
  2xs: 6px
  xs: 8px
  sm: 10px
  md: 16px
  lg: 22px
  xl: 32px
  2xl: 64px
  3xl: 96px
  gutter: 64px
motion:
  state-change:
    duration: 100ms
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
    backgroundColor: "#19191c"
    height: 72px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 40px
    padding: 8px 24px
  button-secondary:
    backgroundColor: "#19191c"
    textColor: "{colors.text}"
    rounded: "{rounded.full}"
    height: 40px
    padding: 8px 24px
  card:
    backgroundColor: "#19191c"
    rounded: "{rounded.lg}"
    padding: 24px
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

# JetBrains

## Overview

JetBrains has a dark interface: white (#ffffff) text on black (#000000). Actions are white (#ffffff), so color comes from pictures and small accents. Headlines are set in JetBrains Modul, running text in JetBrains Sans.

Measured with StyleGrab on https://www.jetbrains.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#000000):** black, the page itself, about 82 % of the page.
- **Text (#ffffff):** white, headlines and running text. The site calls it `--rs-color-white`.
- **Muted (#808080):** gray, secondary text, captions and labels.
- **Border (#333333):** near-black, hairlines between areas.
- **Primary (#ffffff):** white, the main button and other actions; text on it is #19191c. The site calls it `--rs-color-white`.
- **Accent 1 (#6b57ff):** vivid indigo, an accent for highlights and illustrations. The site calls it `--rs-color-primary-light-theme`.
- **Accent 2 (#00d886):** vivid green, an accent for highlights and illustrations.
- **Accent 3 (#089e8c):** teal, an accent for highlights and illustrations.

Largest gradient on the page: `linear-gradient(104deg, rgba(57, 1, 62, 0.6) 5.01%, rgba(122, 4, 82, 0.5) 60.21%)`.

## Typography

- **JetBrains Sans** for headings, body text and navigation, weights 400 and 600. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | JetBrains Modul | 44px | 250 | 1 | 0 | 32px |
| Section headline | JetBrains Sans | 35px | 600 | 1.2 | 0 | 28px |
| Small headline | JetBrains Sans | 20px | 600 | 1.4 | 0 | same |
| Running text | JetBrains Sans | 20px | 400 | 1.4 | 0 | same |
| Small text | JetBrains Sans | 16px | 400 | 1.5 | 0.002em | same |
| Navigation | JetBrains Sans | 20px | 400 | 1.4 | 0 | same |
| Buttons | JetBrains Sans | 16px | 400 | 1.5 | 0.002em | same |

## Layout

- Side margin 64px on large screens, 16px on phones.
- Sections have 64px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 6px, 7px, 8px, 10px, 12px, 16px, 22px, 24px, 32px, 64px and 96px.

## Elevation & Depth

The design is flat: no drop shadows. Areas are separated by hairlines in #333333.

## Shapes

- Buttons: fully rounded.
- Cards: 8px radius.
- Radii on the page: 4px, 6px, 8px, 16px and full.

## Motion

Links and buttons change state in `100ms ease`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #ffffff, text #19191c, fully rounded, 40px high, 16px weight 400.
- **Second button:** background #19191c, text #ffffff, fully rounded, 40px high, 16px weight 400; the page shows it on a picture.
- **Card:** background #19191c, 8px radius, border 1px solid #757577, 24px padding.
- **Navigation bar:** 72px high, background #19191c.

## Do's and Don'ts

- Do keep #ffffff for the main action on a screen.
- Do use the accents (#6b57ff, #00d886 and #089e8c) in small areas only.
- Don't set headlines in bold: the main headline has weight 250.
- Don't add drop shadows.
- Do make buttons fully rounded.
