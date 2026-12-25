---
version: alpha
name: "Sketch"
description: "Design system of sketch.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#f5f5f5"
  surface: "#ffffff"
  text: "#212123"
  muted: "#5c5c5c"
  border: "#e6e6e6"
  primary: "#151515"
  on-primary: "#ffffff"
typography:
  display:
    fontFamily: Reckless
    fontSize: 76px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: -0.02em
  h2:
    fontFamily: Reckless
    fontSize: 76px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: -0.02em
  h3:
    fontFamily: Inter
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.09
  h4:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.5
  body:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.6
  nav:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1
  button:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.5
  phone:
    display:
      fontFamily: Reckless
      fontSize: 48px
      fontWeight: 500
      lineHeight: 1
    h2:
      fontFamily: Reckless
      fontSize: 44px
      fontWeight: 500
      lineHeight: 1
    h3:
      fontFamily: Inter
      fontSize: 18px
      fontWeight: 600
      lineHeight: 1.09
rounded:
  sm: 8px
  md: 16px
  lg: 20px
  full: 9999px
spacing:
  2xs: 4px
  xs: 6px
  sm: 8px
  md: 11px
  lg: 14px
  xl: 20px
  2xl: 32px
  3xl: 52px
  gutter: 32px
motion:
  state-change:
    duration: 160ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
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
    rounded: "{rounded.full}"
    height: 47px
    padding: 11px 24px
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.lg}"
    padding: 32px
  input:
    backgroundColor: "#f9f9f9"
    textColor: "#000000"
    rounded: "{rounded.md}"
    height: 48px
    padding: 0 14px
  panel:
    backgroundColor: "{colors.surface}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
---

# Sketch

## Overview

Sketch has a light interface: warm near-black (#212123) text on off-white (#f5f5f5). Actions are near-black (#151515), so color comes from pictures and small accents. Headlines are set in Reckless, running text in Inter.

Measured with StyleGrab on https://www.sketch.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#f5f5f5):** off-white, the page itself, about 83 % of the page.
- **Surface (#ffffff):** white, panels and cards that sit on the page, about 8 % of the page.
- **Text (#212123):** warm near-black, headlines and running text.
- **Muted (#5c5c5c):** dark gray, secondary text, captions and labels.
- **Border (#e6e6e6):** very light gray, hairlines between areas.
- **Primary (#151515):** near-black, the main button and other actions; text on it is #ffffff.

Largest gradient on the page: `linear-gradient(rgba(0, 0, 0, 0) 0%, rgb(20, 29, 51) 50%)`.

## Typography

- **Inter** for headings, body text and navigation, weights 400, 500 and 600. It is free on Google Fonts.
- **Reckless** for headings, weight 500. It is sold by Displaay. Without a license use Newsreader, which is free on Google Fonts and looks similar.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Reckless | 76px | 500 | 1 | -0.02em | 48px |
| Section headline | Reckless | 76px | 500 | 1 | -0.02em | 44px |
| Card headline | Inter | 22px | 600 | 1.09 | 0 | 18px |
| Small headline | Inter | 16px | 600 | 1.5 | 0 | same |
| Running text | Inter | 16px | 400 | 1.5 | 0 | same |
| Small text | Inter | 15px | 400 | 1.6 | 0 | same |
| Navigation | Inter | 16px | 600 | 1 | 0 | same |
| Buttons | Inter | 16px | 600 | 1.5 | 0 | same |

## Layout

- Side margin 32px on large screens, 28px on phones.
- Sections have 32px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 4px, 6px, 8px, 11px, 12px, 14px, 16px, 20px, 24px, 32px and 52px.
- The layout changes at 640px, 768px, 1024px, 1220px, 1440px and 1600px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 40px 200px #c8abad`
- `inset 0 1px 1px rgba(0, 0, 0, 0.05), inset 0 1px 4px rgba(255, 255, 255, 0.55), inset 0 -2px 4px rgba(0, 0, 0, 0.94), 0 1px 4px rgba(0, 0, 0, 0.2)`
- `0 0 4px rgba(0, 0, 0, 0.08), 0 4px 8px rgba(0, 0, 0, 0.02), 0 1px 2px rgba(0, 0, 0, 0.08)`

## Shapes

- Buttons: fully rounded.
- Cards: 20px radius.
- Text fields: 16px radius.
- Radii on the page: 8px, 16px, 20px and full.

## Motion

Links and buttons change state in `160ms cubic-bezier(0.23, 1, 0.32, 1)`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background `linear-gradient(rgba(0, 0, 0, 0) 0%, rgba(255, 255, 255, 0.05) 50%, rgba(255, 255, 255, 0.15) 100%), none, #151515`, text #ffffff, fully rounded, 47px high, 16px weight 600; the page shows it on a picture.
- **Card:** background #ffffff, 20px radius, 32px padding.
- **Text field:** background #f9f9f9, 16px radius, 48px high, border 1px solid #e6e6e6.
- **Navigation bar:** 80px high, background #f5f5f5.

## Do's and Don'ts

- Do keep #151515 for the main action on a screen.
- Don't add further colors: the page gets by with the ones above.
- Do keep headlines at weight 500, not bolder.
- Do tighten large headlines (-0.02em); leave running text at normal spacing.
- Do make buttons fully rounded.
- Don't copy this one: placeholder in a field (#818181 on #f9f9f9) has a contrast of 3.7 : 1, below the 4.5 : 1 that WCAG AA asks for small text; #727272 would pass.
