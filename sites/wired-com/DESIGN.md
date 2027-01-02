---
version: alpha
name: "WIRED"
description: "Design system of wired.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#f3f3f3"
  text: "#000000"
  muted: "#333333"
  border: "#e5e5e5"
  primary: "#000000"
  on-primary: "#ffffff"
typography:
  display:
    fontFamily: Wired Display
    fontSize: 44px
    fontWeight: 400
    lineHeight: 0.93
    letterSpacing: -0.011em
  h2:
    fontFamily: Wired Display
    fontSize: 26px
    fontWeight: 400
    lineHeight: 1.08
  h3:
    fontFamily: Apercu
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.18
  body:
    fontFamily: Breve Text
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0.006em
  small:
    fontFamily: WIRED Mono
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.33
    letterSpacing: 0.092em
  nav:
    fontFamily: WIRED Mono
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.23
    letterSpacing: 0.069em
  button:
    fontFamily: WIRED Mono
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.33
    letterSpacing: 0.092em
rounded:
  none: 0px
  md: 4px
spacing:
  xs: 4px
  sm: 8px
  md: 10px
  lg: 14px
  xl: 24px
  2xl: 32px
  3xl: 64px
  gutter: 64px
motion:
  state-change:
    duration: 200ms
    timingFunction: ease-in-out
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
    height: 57px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    height: 32px
    padding: 8px 8px
  panel:
    backgroundColor: "{colors.surface}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
---

# WIRED

## Overview

WIRED has a light interface: black (#000000) text on white (#ffffff). Actions are black (#000000), so color comes from pictures and small accents. Headlines are set in Wired Display, running text in Breve Text.

Measured with StyleGrab on https://www.wired.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 80 % of the page. The site calls it `--a3`.
- **Surface (#f3f3f3):** very light gray, panels and cards that sit on the page, about 19 % of the page. The site calls it `--color-surface-ad`.
- **Text (#000000):** black, headlines and running text. The site calls it `--color-text-byline`.
- **Muted (#333333):** near-black, secondary text, captions and labels. The site calls it `--color-text-dek`.
- **Border (#e5e5e5):** very light gray, hairlines between areas. The site calls it `--color-divider`.
- **Primary (#000000):** black, the main button and other actions; text on it is #ffffff. The site calls it `--color-logo-accent`.

## Typography

- **Breve Text** for body text, weight 400. Check its license before you use it.
- **Apercu** for headings, weights 400 and 700. It is sold by Colophon Foundry. Without a license use DM Sans, which is free on Google Fonts and looks similar.
- **Wired Display** for headings, weight 400. Check its license before you use it.
- **WIRED Mono** for navigation, weights 400 and 700. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Wired Display | 44px | 400 | 0.93 | -0.011em | same |
| Section headline | Wired Display | 26px | 400 | 1.08 | 0 | same |
| Card headline | Apercu | 17px | 400 | 1.18 | 0 | same |
| Running text | Breve Text | 16px | 400 | 1.5 | 0.006em | same |
| Small text | WIRED Mono | 12px | 400 | 1.33 | 0.092em | same |
| Navigation | WIRED Mono | 13px | 400 | 1.23 | 0.069em | same |
| Buttons | WIRED Mono | 12px | 400 | 1.33 | 0.092em | same |

## Layout

- Side margin 64px.
- Sections have 40px of space above and below.
- Distances follow a 8px grid.
- Most used distances: 4px, 8px, 10px, 12px, 14px, 16px, 24px, 32px and 64px.
- The layout changes at 320px, 480px, 768px, 1024px, 1280px and 1600px.

## Elevation & Depth

The design is flat: no drop shadows. Areas are separated by hairlines in #e5e5e5.

## Shapes

- Buttons: square.
- Radii on the page: 4px.

## Motion

Links and buttons change state in `200ms ease-in-out`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #000000, text #ffffff, square, 32px high, 12px weight 400, capital letters.
- **Navigation bar:** 57px high, background #ffffff, stays at the top while scrolling, bottom line 1px solid #000000.

## Do's and Don'ts

- Do keep #000000 for the main action on a screen.
- Don't add further colors: the page gets by with the ones above.
- Don't set headlines in bold: the main headline has weight 400.
- Don't add drop shadows.
- Do keep the corners of buttons square.
