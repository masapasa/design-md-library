---
version: alpha
name: "WordPress.com"
description: "Design system of wordpress.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#f6f7f7"
  text: "#101517"
  muted: "#3c434a"
  border: "#c3c4c7"
  primary: "#3858e9"
  on-primary: "#ffffff"
typography:
  display:
    fontFamily: Recoleta
    fontSize: 100px
    fontWeight: 400
    lineHeight: 1
  h2:
    fontFamily: Recoleta
    fontSize: 56px
    fontWeight: 400
    lineHeight: 1.14
  h3:
    fontFamily: Recoleta
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1.25
  body:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.44
  small:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 2
    letterSpacing: 0.01em
  nav:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.54
  button:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.5
  phone:
    display:
      fontFamily: Recoleta
      fontSize: 60px
      fontWeight: 400
      lineHeight: 1
    h2:
      fontFamily: Recoleta
      fontSize: 32px
      fontWeight: 400
      lineHeight: 1.14
    h3:
      fontFamily: Recoleta
      fontSize: 20px
      fontWeight: 400
      lineHeight: 1.25
    body:
      fontFamily: Inter
      fontSize: 16px
      fontWeight: 400
      lineHeight: 1.44
rounded:
  sm: 4px
  md: 9px
  lg: 16px
  full: 9999px
spacing:
  xs: 8px
  sm: 12px
  md: 17px
  lg: 23px
  xl: 30px
  2xl: 96px
  gutter: 36px
motion:
  state-change:
    duration: 150ms
    timingFunction: ease-out
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
  caption:
    textColor: "{colors.muted}"
    typography: "{typography.small}"
  navigation:
    backgroundColor: "{colors.primary}"
    height: 64px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    height: 48px
    padding: 12px 36px
  button-secondary:
    backgroundColor: "{colors.text}"
    textColor: "{colors.background}"
    rounded: "{rounded.sm}"
    height: 48px
    padding: 12px 36px
  card:
    backgroundColor: "{colors.background}"
    rounded: "{rounded.md}"
    padding: 23px
  panel:
    backgroundColor: "{colors.surface}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
---

# WordPress.com

## Overview

WordPress.com has a light interface: cool near-black (#101517) text on white (#ffffff), with vivid blue (#3858e9) for actions. Headlines are set in Recoleta, running text in Inter.

Measured with StyleGrab on https://wordpress.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 35 % of the page. The site calls it `--studio-white`.
- **Surface (#f6f7f7):** off-white, panels and cards that sit on the page, about 62 % of the page. The site calls it `--studio-gray-0`.
- **Text (#101517):** cool near-black, headlines and running text. The site calls it `--studio-gray-100`.
- **Muted (#3c434a):** cool dark gray, secondary text, captions and labels. The site calls it `--studio-gray-70`.
- **Border (#c3c4c7):** cool light gray, hairlines between areas. The site calls it `--studio-gray-10`.
- **Primary (#3858e9):** vivid blue, the main button and other actions; text on it is #ffffff. The site calls it `--studio-blue`.

Largest gradient on the page: `linear-gradient(rgba(246, 247, 247, 0), rgba(246, 247, 247, 0.75))`.

## Typography

- **Inter** for body text and navigation, weights 400, 500 and 600. It is free on Google Fonts.
- **Recoleta** for headings, weight 400. It is sold by Latinotype. Without a license use Fraunces, which is free on Google Fonts and looks similar.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Recoleta | 100px | 400 | 1 | 0 | 60px |
| Section headline | Recoleta | 56px | 400 | 1.14 | 0 | 32px |
| Card headline | Recoleta | 32px | 400 | 1.25 | 0 | 20px |
| Running text | Inter | 18px | 400 | 1.44 | 0 | 16px |
| Small text | Inter | 14px | 400 | 2 | 0.01em | same |
| Navigation | Inter | 13px | 500 | 1.54 | 0 | same |
| Buttons | Inter | 16px | 500 | 1.5 | 0 | same |

## Layout

- Side margin 36px on large screens, 18px on phones.
- Sections have 96px of space above and below.
- Most used distances: 8px, 12px, 13px, 17px, 18px, 20px, 23px, 24px, 30px, 36px and 96px.
- The layout changes at 480px, 768px, 900px, 960px, 1025px and 1152px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 11px 28px rgba(0, 0, 0, 0.35), 0 1px 4px rgba(0, 0, 0, 0.2)`
- `0 10px 30px rgba(16, 21, 23, 0.18)`

## Shapes

- Buttons: 4px radius.
- Cards: 9px radius.
- Radii on the page: 4px, 9px, 16px and full.

## Motion

Links and buttons change state in `150ms ease-out`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #3858e9, text #ffffff, 4px radius, 48px high, 16px weight 500.
- **Second button:** background #101517, text #ffffff, 4px radius, 48px high, 16px weight 500.
- **Card:** background #ffffff, 9px radius, 23px padding.
- **Navigation bar:** 64px high, background #3858e9, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #3858e9 for the main action on a screen.
- Don't add further colors: the page gets by with the ones above.
- Don't set headlines in bold: the main headline has weight 400.
- Do round buttons by 4px, not more.
