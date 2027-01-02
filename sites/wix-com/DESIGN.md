---
version: alpha
name: "Wix"
description: "Design system of wix.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  text: "#000000"
  border: "#eaeaea"
  primary: "#000000"
  on-primary: "#ffffff"
  accent-1: "#9feaff"
  accent-2: "#1e56c3"
typography:
  display:
    fontFamily: Wix Madefor Display
    fontSize: 81.6px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: -0.02em
  h2:
    fontFamily: Wix Madefor Display
    fontSize: 20.8px
    fontWeight: 500
    lineHeight: 1.14
    letterSpacing: -0.01em
  h4:
    fontFamily: Wix Madefor Display
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.3
  body:
    fontFamily: Wix Madefor Text
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.44
  small:
    fontFamily: Wix Madefor Display
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.25
  nav:
    fontFamily: Helvetica Neue
    fontSize: 16px
    fontWeight: 400
  button:
    fontFamily: Madefor Text Mediumbold
    fontSize: 20px
    fontWeight: 400
  phone:
    display:
      fontFamily: Wix Madefor Display
      fontSize: 39.6px
      fontWeight: 400
      lineHeight: 1.2
rounded:
  sm: 11.1px
  md: 15px
  full: 9999px
spacing:
  xs: 5px
  sm: 10px
  md: 13px
  lg: 18px
  xl: 67px
  2xl: 100px
  gutter: 67px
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
    height: 72px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 54px
    padding: 0 34px
  button-secondary:
    backgroundColor: "#166aea"
    textColor: "{colors.background}"
    rounded: "{rounded.full}"
    height: 40px
    padding: 8px 30px
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
  highlight-1:
    backgroundColor: "{colors.accent-1}"
  highlight-2:
    backgroundColor: "{colors.accent-2}"
---

# Wix

## Overview

Wix has a light interface: black (#000000) text on white (#ffffff). Actions are black (#000000), so color comes from pictures and small accents. Headlines are set in Wix Madefor Display, running text in Wix Madefor Text.

Measured with StyleGrab on https://www.wix.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 94 % of the page. The site calls it `--wst-color-fill-base-1`.
- **Text (#000000):** black, headlines and running text. The site calls it `--wst-color-text-primary`.
- **Border (#eaeaea):** very light gray, hairlines between areas.
- **Primary (#000000):** black, the main button and other actions; text on it is #ffffff. The site calls it `--wst-color-title`.
- **Accent 1 (#9feaff):** pale cyan, an accent for highlights and illustrations. The site calls it `--c2-color`.
- **Accent 2 (#1e56c3):** vivid blue, an accent for highlights and illustrations.

Largest gradient on the page: `linear-gradient(rgb(254, 254, 249) 0%, rgb(254, 254, 240) 20%, rgba(253, 255, 203, 0.333) 65%, rgb(254, 254, 240) 90%, rgb(254, 254, 249) 100%)`.

## Typography

- **Wix Madefor Text** for body text, weights 400 and 500. It is free on Google Fonts.
- **Wix Madefor Display** for headings, weights 400 and 500. It is free on Google Fonts.
- **Helvetica Neue** for navigation, weight 400. It is sold by Monotype. Without a license use Inter, which is free on Google Fonts and looks similar.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Wix Madefor Display | 81.6px | 400 | 1.2 | -0.02em | 39.6px |
| Section headline | Wix Madefor Display | 20.8px | 500 | 1.14 | -0.01em | same |
| Small headline | Wix Madefor Display | 16px | 500 | 1.3 | 0 | same |
| Running text | Wix Madefor Text | 16px | 400 | 1.44 | 0 | same |
| Small text | Wix Madefor Display | 12px | 400 | 1.25 | 0 | same |
| Navigation | Helvetica Neue | 16px | 400 | normal | 0 | same |
| Buttons | Madefor Text Mediumbold | 20px | 400 | normal | 0 | same |

## Layout

- Side margin 67px on large screens, 31px on phones.
- Sections have 74px of space above and below.
- Most used distances: 2px, 5px, 6px, 10px, 12px, 13px, 15px, 18px, 20px, 67px and 100px.
- The layout changes at 640px, 768px, 769px and 1100px.

## Elevation & Depth

Shadows in use, strongest first:

- `inset -2.51px -2.51px 2.51px #ffffff, inset 2.51px 2.51px 2.51px #fcfcfc, 0 19.19px 39.51px rgba(0, 0, 0, 0.1)`
- `0 38px 40px -27px rgba(60, 125, 196, 0.1)`

## Shapes

- Buttons: fully rounded.
- Radii on the page: 11.1px, 15px and full.

## Motion

Links and buttons change state in `200ms ease`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #000000, text #ffffff, fully rounded, 54px high, 20px weight 400.
- **Second button:** background #166aea, text #ffffff, fully rounded, 40px high, 16px weight 400.
- **Navigation bar:** 72px high, background #ffffff.

## Do's and Don'ts

- Do keep #000000 for the main action on a screen.
- Do use the accents (#9feaff and #1e56c3) in small areas only.
- Don't set headlines in bold: the main headline has weight 400.
- Do tighten large headlines (-0.02em); leave running text at normal spacing.
- Do make buttons fully rounded.
