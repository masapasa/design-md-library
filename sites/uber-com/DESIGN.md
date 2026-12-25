---
version: alpha
name: "Uber"
description: "Design system of uber.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#f6f6f6"
  inverse: "#000000"
  text: "#000000"
  primary: "#111111"
  on-primary: "#fcfcfc"
typography:
  display:
    fontFamily: Uber Move
    fontSize: 52px
    fontWeight: 700
    lineHeight: 1.23
  h2:
    fontFamily: Uber Move
    fontSize: 36px
    fontWeight: 700
    lineHeight: 1.22
  h3:
    fontFamily: Uber Move Text
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.33
  body:
    fontFamily: Uber Move Text
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: Uber Move Text
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.67
  nav:
    fontFamily: Uber Move
    fontSize: 24px
    fontWeight: 400
    lineHeight: 4.67
  button:
    fontFamily: Uber Move Text
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.25
  phone:
    display:
      fontFamily: Uber Move
      fontSize: 36px
      fontWeight: 700
      lineHeight: 1.23
    h2:
      fontFamily: Uber Move
      fontSize: 28px
      fontWeight: 700
      lineHeight: 1.22
rounded:
  md: 8px
  full: 9999px
spacing:
  2xs: 4px
  xs: 8px
  sm: 10px
  md: 14px
  lg: 20px
  xl: 25px
  2xl: 36px
  3xl: 64px
motion:
  state-change:
    duration: 500ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
  navigation:
    backgroundColor: "{colors.inverse}"
    height: 64px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    height: 48px
    padding: 14px 25px
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    rounded: "{rounded.full}"
    height: 48px
    padding: 14px 16px
  card:
    backgroundColor: "#272727"
    rounded: "{rounded.md}"
    padding: 16px
  panel:
    backgroundColor: "{colors.surface}"
  inverse-section:
    backgroundColor: "{colors.inverse}"
---

# Uber

## Overview

Uber has a light interface: black (#000000) text on white (#ffffff). Actions are near-black (#111111), so color comes from pictures and small accents. Headlines are set in Uber Move, running text in Uber Move Text.

Measured with StyleGrab on https://www.uber.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 15 % of the page. The site calls it `--base-red-100`.
- **Surface (#f6f6f6):** off-white, panels and cards that sit on the page, about 1 % of the page. The site calls it `--base-neutral-98`.
- **Inverse (#000000):** black, sections that switch to the opposite tone, about 80 % of the page. The site calls it `--base-red-0`.
- **Text (#000000):** black, headlines and running text. The site calls it `--base-red-0`.
- **Primary (#111111):** near-black, the main button and other actions; text on it is #fcfcfc. The site calls it `--base-neutral-18`.

Largest gradient on the page: `linear-gradient(rgba(0, 0, 0, 0) calc(100% - 1px), rgb(255, 255, 255) 1px), linear-gradient(rgba(0, 0, 0, 0) calc(100% - 1px), rgb(203, 203, 203) 1px)`.

## Typography

- **Uber Move Text** for headings and body text, weights 400 and 500. Check its license before you use it.
- **Uber Move** for headings and navigation, weights 400 and 700. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Uber Move | 52px | 700 | 1.23 | 0 | 36px |
| Section headline | Uber Move | 36px | 700 | 1.22 | 0 | 28px |
| Card headline | Uber Move Text | 18px | 500 | 1.33 | 0 | same |
| Running text | Uber Move Text | 16px | 400 | 1.5 | 0 | same |
| Small text | Uber Move Text | 12px | 400 | 1.67 | 0 | same |
| Navigation | Uber Move | 24px | 400 | 4.67 | 0 | same |
| Buttons | Uber Move Text | 16px | 500 | 1.25 | 0 | same |

## Layout

- Distances follow a 4px grid.
- Most used distances: 4px, 8px, 10px, 12px, 14px, 16px, 20px, 24px, 25px, 36px and 64px.
- The layout changes at 320px, 600px, 768px, 1024px, 1120px and 1136px.

## Elevation & Depth

The design is flat: no drop shadows. Areas are separated by a change of background to #f6f6f6.

## Shapes

- Buttons: 8px radius.
- Cards: 8px radius.
- Radii on the page: 8px and full.

## Motion

Links and buttons change state in `500ms cubic-bezier(0.22, 1, 0.36, 1)`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #111111, text #fcfcfc, 8px radius, 48px high, 16px weight 500.
- **Second button:** background #f6f6f6, text #111111, fully rounded, 48px high, 16px weight 500; the page shows it on #000000.
- **Card:** background #272727, 8px radius, 16px padding.
- **Navigation bar:** 64px high, background #000000, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #111111 for the main action on a screen.
- Don't add further colors: the page gets by with the ones above.
- Do keep headlines heavy (weight 700).
- Don't add drop shadows.
- Do round buttons by 8px, not more.
