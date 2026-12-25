---
version: alpha
name: "Grafana"
description: "Design system of grafana.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#f4f4f6"
  surface: "#f9f9fa"
  text: "#000000"
  muted: "#454554"
  border: "#e8e8e9"
  primary: "#1b55f5"
  on-primary: "#ffffff"
typography:
  display:
    fontFamily: Poppins
    fontSize: 60px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: -0.025em
  h2:
    fontFamily: Poppins
    fontSize: 48px
    fontWeight: 600
    lineHeight: 1.13
    letterSpacing: -0.025em
  h3:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.38
  body:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.38
  nav:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: -0.01em
  button:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.56
  phone:
    display:
      fontFamily: Poppins
      fontSize: 48px
      fontWeight: 600
      lineHeight: 1.25
    h2:
      fontFamily: Poppins
      fontSize: 30px
      fontWeight: 600
      lineHeight: 1.13
rounded:
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
spacing:
  2xs: 4px
  xs: 8px
  sm: 10px
  md: 16px
  lg: 20px
  xl: 32px
  2xl: 48px
  3xl: 64px
  gutter: 16px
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
  navigation:
    backgroundColor: "#ffffff"
    height: 78px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    height: 48px
    padding: 12px 20px
  button-secondary:
    backgroundColor: "#ffffff"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    height: 68px
    padding: 0 20px
  input:
    backgroundColor: "#ffffff"
    textColor: "#2e2e38"
    rounded: "{rounded.sm}"
    height: 50px
    padding: 0 44px
  panel:
    backgroundColor: "{colors.surface}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
---

# Grafana

## Overview

Grafana has a light interface: black (#000000) text on very light gray (#f4f4f6), with vivid blue (#1b55f5) for actions. Headlines are set in Poppins, running text in Inter.

Measured with StyleGrab on https://grafana.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#f4f4f6):** very light gray, the page itself, about 56 % of the page. The site calls it `--surface-background`.
- **Surface (#f9f9fa):** off-white, panels and cards that sit on the page, about 17 % of the page. The site calls it `--surface-muted`.
- **Text (#000000):** black, headlines and running text. The site calls it `--foreground`.
- **Muted (#454554):** cool dark gray, secondary text, captions and labels. The site calls it `--text-body`.
- **Border (#e8e8e9):** very light gray, hairlines between areas.
- **Primary (#1b55f5):** vivid blue, the main button and other actions; text on it is #ffffff. The site calls it `--button-primary`.

Largest gradient on the page: `linear-gradient(rgb(244, 244, 246) 20%, rgba(255, 255, 255, 0)), linear-gradient(120deg, rgb(247, 191, 163) 10%, rgb(230, 179, 230) 40%, rgb(163, 216, 247) 75%, rgb(123, 231, 231))`.

## Typography

- **Inter** for body text and navigation, weights 400, 500 and 600. It is free on Google Fonts.
- **Poppins** for headings, weights 500 and 600. It is free on Google Fonts.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Poppins | 60px | 600 | 1.25 | -0.025em | 48px |
| Section headline | Poppins | 48px | 600 | 1.13 | -0.025em | 30px |
| Card headline | Inter | 18px | 600 | 1.38 | 0 | same |
| Running text | Inter | 16px | 400 | 1.5 | 0 | same |
| Small text | Inter | 14px | 500 | 1.38 | 0 | same |
| Navigation | Inter | 13px | 500 | 1.5 | -0.01em | same |
| Buttons | Inter | 18px | 600 | 1.56 | 0 | same |

## Layout

- Side margin 16px.
- Sections have 64px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 2px, 4px, 8px, 10px, 12px, 16px, 20px, 24px, 32px, 48px and 64px.
- The layout changes at 426px, 550px, 640px, 768px, 1024px and 1280px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 0 0 1px rgba(0, 0, 0, 0.05), 0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)`
- `0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)`
- `0 1px 2px rgba(0, 0, 0, 0.05)`

## Shapes

- Buttons: 8px radius.
- Text fields: 8px radius.
- Radii on the page: 8px, 12px, 16px, 24px and full.

## Motion

Links and buttons change state in `150ms cubic-bezier(0.4, 0, 0.2, 1)`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #1b55f5, text #ffffff, 8px radius, 48px high, border 1px solid #1440e1, 18px weight 600.
- **Second button:** background #ffffff, text #000000, 12px radius, 68px high, border 1px solid #f2f2f4, 16px weight 500.
- **Text field:** background #ffffff, 8px radius, 50px high, border 1px solid #d8d8df.
- **Navigation bar:** 78px high, background #ffffff, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #1b55f5 for the main action on a screen.
- Don't add further colors: the page gets by with the ones above.
- Do keep headlines at weight 600, not bolder.
- Do tighten large headlines (-0.025em); leave running text at normal spacing.
- Do round buttons by 8px, not more.
