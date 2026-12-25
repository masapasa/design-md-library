---
version: alpha
name: "Brex"
description: "Design system of brex.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#f3f3f7"
  inverse: "#000710"
  text: "#15191e"
  muted: "#60646c"
  border: "#e3e6ed"
  primary: "#ff3d00"
  on-primary: "#fcfcfd"
typography:
  display:
    fontFamily: Inter
    fontSize: 72px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: -0.02em
  h2:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: -0.02em
  h3:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.21
    letterSpacing: -0.02em
  h4:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: -0.02em
  body:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: -0.02em
  small:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.33
    letterSpacing: -0.02em
  nav:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.43
    letterSpacing: -0.01em
  button:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.57
  phone:
    display:
      fontFamily: Inter
      fontSize: 36px
      fontWeight: 600
      lineHeight: 1
    h2:
      fontFamily: Inter
      fontSize: 30px
      fontWeight: 600
      lineHeight: 1
rounded:
  sm: 6px
  md: 10px
  lg: 12px
  full: 9999px
spacing:
  2xs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 20px
  xl: 32px
  2xl: 48px
  3xl: 72px
  gutter: 72px
  container: 1266px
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
  navigation:
    backgroundColor: "{colors.background}"
    height: 60px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    height: 36px
    padding: 0 12px
  button-primary-hover:
    backgroundColor: "#ff6615"
  input:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    rounded: "{rounded.lg}"
    height: 58px
    padding: 0 12px
  panel:
    backgroundColor: "{colors.surface}"
  inverse-section:
    backgroundColor: "{colors.inverse}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
---

# Brex

## Overview

Brex has a light interface: cool near-black (#15191e) text on white (#ffffff), with vivid red-orange (#ff3d00) for actions. Everything is set in Inter.

Measured with StyleGrab on https://www.brex.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 51 % of the page.
- **Surface (#f3f3f7):** cool very light gray, panels and cards that sit on the page, about 18 % of the page.
- **Inverse (#000710):** cool near-black, sections that switch to the opposite tone, about 30 % of the page.
- **Text (#15191e):** cool near-black, headlines and running text.
- **Muted (#60646c):** cool dark gray, secondary text, captions and labels.
- **Border (#e3e6ed):** cool very light gray, hairlines between areas.
- **Primary (#ff3d00):** vivid red-orange, the main button and other actions; text on it is #fcfcfd.

## Typography

- **Inter** for headings, body text and navigation, weights 400, 500 and 600. It is free on Google Fonts.
- **Flecha** for small parts of the page, weight 500. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Inter | 72px | 600 | 1 | -0.02em | 36px |
| Section headline | Inter | 48px | 600 | 1 | -0.02em | 30px |
| Card headline | Inter | 24px | 600 | 1.21 | -0.02em | same |
| Small headline | Inter | 20px | 400 | 1.2 | -0.02em | same |
| Running text | Inter | 16px | 400 | 1.5 | -0.02em | same |
| Small text | Inter | 12px | 500 | 1.33 | -0.02em | same |
| Navigation | Inter | 14px | 600 | 1.43 | -0.01em | same |
| Buttons | Inter | 14px | 400 | 1.57 | 0 | same |

## Layout

- Content is at most 1266px wide and centered.
- Side margin 72px on large screens, 24px on phones.
- Sections have 48px of space above and below.
- Distances follow a 8px grid.
- Most used distances: 4px, 8px, 12px, 16px, 20px, 24px, 32px, 48px, 72px, 80px and 160px.
- The layout changes at 1024px and 1680px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 1px 0 rgba(66, 87, 138, 0.15)`
- `0 1px 1px rgba(0, 0, 0, 0.04)`

## Shapes

- Buttons: 10px radius.
- Text fields: 12px radius.
- Radii on the page: 6px, 10px, 12px and full.

## Motion

Links and buttons change state in `500ms ease`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #ff3d00, text #fcfcfd, 10px radius, 36px high, border 1px solid #ff3d00, 14px weight 400; on hover background #ff6615 and border 1px solid #ff6615.
- **Text field:** background #ffffff, 12px radius, 58px high, border 1px solid #e3e6ed.
- **Navigation bar:** 60px high, background #ffffff, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #ff3d00 for the main action on a screen.
- Don't add further colors: the page gets by with the ones above.
- Do keep headlines at weight 600, not bolder.
- Do tighten large headlines (-0.02em); leave running text at normal spacing.
- Do round buttons by 10px, not more.
- Don't copy this one: main button (#fcfcfd on #ff3d00) has a contrast of 3.46 : 1, below the 4.5 : 1 that WCAG AA asks for small text; with #d83910 as the background it would pass.
