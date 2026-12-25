---
version: alpha
name: "Ramp"
description: "Design system of ramp.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#f4f2f0"
  text: "#0c0a08"
  muted: "#6d6c6b"
  border: "#e9e9e9"
  primary: "#e4f222"
  on-primary: "#0c0a08"
typography:
  display:
    fontFamily: TWK Lausanne
    fontSize: 64px
    fontWeight: 400
    lineHeight: 1
  h2:
    fontFamily: TWK Lausanne
    fontSize: 28px
    fontWeight: 400
    lineHeight: 1.14
  h3:
    fontFamily: TWK Lausanne
    fontSize: 24px
    fontWeight: 400
    lineHeight: 1.17
  body:
    fontFamily: TWK Lausanne
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.38
  small:
    fontFamily: TWK Lausanne
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.43
  nav:
    fontFamily: TWK Lausanne
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.43
  button:
    fontFamily: TWK Lausanne
    fontSize: 14px
    fontWeight: 400
    lineHeight: 0.74
  phone:
    display:
      fontFamily: TWK Lausanne
      fontSize: 40px
      fontWeight: 400
      lineHeight: 1
    h2:
      fontFamily: TWK Lausanne
      fontSize: 22px
      fontWeight: 400
      lineHeight: 1.14
    h3:
      fontFamily: TWK Lausanne
      fontSize: 20px
      fontWeight: 400
      lineHeight: 1.17
    body:
      fontFamily: TWK Lausanne
      fontSize: 15px
      fontWeight: 400
      lineHeight: 1.38
rounded:
  sm: 6px
  md: 12px
  full: 9999px
spacing:
  2xs: 4px
  xs: 6px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 20px
  2xl: 32px
  3xl: 48px
  gutter: 64px
motion:
  state-change:
    duration: 300ms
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
    height: 102px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    height: 34px
    padding: 12px 16px
  button-secondary:
    backgroundColor: "#1a1919"
    textColor: "{colors.background}"
    rounded: "{rounded.sm}"
    height: 34px
    padding: 12px 16px
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: 32px
  input:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    height: 62px
    padding: 0 20px
  panel:
    backgroundColor: "{colors.surface}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
---

# Ramp

## Overview

Ramp has a light interface: warm near-black (#0c0a08) text on white (#ffffff), with vivid yellow (#e4f222) for actions. Everything is set in TWK Lausanne.

Measured with StyleGrab on https://ramp.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 98 % of the page. The site calls it `--white`.
- **Surface (#f4f2f0):** very light gray, panels and cards that sit on the page. The site calls it `--grayLight`.
- **Text (#0c0a08):** warm near-black, headlines and running text. The site calls it `--text-primary`.
- **Muted (#6d6c6b):** dark gray, secondary text, captions and labels.
- **Border (#e9e9e9):** very light gray, hairlines between areas.
- **Primary (#e4f222):** vivid yellow, the main button and other actions; text on it is #0c0a08. The site calls it `--solar`.

Largest gradient on the page: `linear-gradient(lab(100 0 0) 60%, rgba(0, 0, 0, 0) 100%)`.

## Typography

- **TWK Lausanne** for headings, body text and navigation, weight 400. It is sold by Weltkern. Without a license use Inter, which is free on Google Fonts and looks similar.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | TWK Lausanne | 64px | 400 | 1 | 0 | 40px |
| Section headline | TWK Lausanne | 28px | 400 | 1.14 | 0 | 22px |
| Card headline | TWK Lausanne | 24px | 400 | 1.17 | 0 | 20px |
| Running text | TWK Lausanne | 16px | 400 | 1.38 | 0 | 15px |
| Small text | TWK Lausanne | 14px | 400 | 1.43 | 0 | same |
| Navigation | TWK Lausanne | 14px | 400 | 1.43 | 0 | same |
| Buttons | TWK Lausanne | 14px | 400 | 0.74 | 0 | same |

## Layout

- Side margin 64px on large screens, 16px on phones.
- Sections have 64px of space above and below.
- Distances follow a 8px grid.
- Most used distances: 4px, 6px, 8px, 12px, 16px, 20px, 24px, 32px, 48px, 64px and 128px.
- The layout changes at 480px, 768px, 992px, 1024px, 1280px and 1440px.

## Elevation & Depth

Shadows in use, strongest first:

- `inset 0 0 2px rgba(255, 255, 255, 0.6)`

## Shapes

- Buttons: 6px radius.
- Cards: 12px radius.
- Text fields: 12px radius.
- Radii on the page: 6px, 12px and full.

## Motion

Links and buttons change state in `300ms cubic-bezier(0.4, 0, 0.2, 1)`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #e4f222, text #0c0a08, 6px radius, 34px high, 14px weight 400.
- **Second button:** background #1a1919, text #ffffff, 6px radius, 34px high, 14px weight 400.
- **Card:** background #f4f2f0, 12px radius, border 1px solid #dfdddb, 32px padding.
- **Text field:** background #ffffff, 12px radius, 62px high, border 1px solid #e9e9e9.
- **Navigation bar:** 102px high, background #ffffff.

## Do's and Don'ts

- Do keep #e4f222 for the main action on a screen.
- Don't add further colors: the page gets by with the ones above.
- Don't set headlines in bold: the main headline has weight 400.
- Do round buttons by 6px, not more.
