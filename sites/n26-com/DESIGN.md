---
version: alpha
name: "N26"
description: "Design system of n26.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#003b39"
  inverse: "#faf8f5"
  text: "#ffffff"
  primary: "#ffffff"
  on-primary: "#1b1b1b"
typography:
  display:
    fontFamily: N26 Extended
    fontSize: 80px
    fontWeight: 400
    lineHeight: 1.1
  body:
    fontFamily: N26
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0.016em
  small:
    fontFamily: N26
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.43
    letterSpacing: 0.019em
  nav:
    fontFamily: N26
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0.019em
  button:
    fontFamily: N26
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: 0.019em
  phone:
    display:
      fontFamily: N26 Extended
      fontSize: 48px
      fontWeight: 400
      lineHeight: 1.1
    body:
      fontFamily: N26
      fontSize: 16px
      fontWeight: 400
      lineHeight: 1.5
rounded:
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  2xl: 80px
  gutter: 80px
motion:
  state-change:
    duration: 300ms
    timingFunction: cubic-bezier(0.4, 0, 0.2, 1)
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
  navigation:
    backgroundColor: "{colors.inverse}"
    height: 73px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 48px
    padding: 12px 24px
  button-secondary:
    backgroundColor: "#ede7e0"
    textColor: "{colors.background}"
    rounded: "{rounded.full}"
    height: 48px
    padding: 12px 24px
  inverse-section:
    backgroundColor: "{colors.inverse}"
---

# N26

## Overview

N26 has a dark interface: white (#ffffff) text on deep teal (#003b39). Actions are white (#ffffff), so color comes from pictures and small accents. Headlines are set in N26 Extended, running text in N26.

Measured with StyleGrab on https://n26.com/en-eu on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#003b39):** deep teal, the page itself, about 12 % of the page. The site calls it `--color-teal-900`.
- **Inverse (#faf8f5):** warm off-white, sections that switch to the opposite tone, about 64 % of the page. The site calls it `--color-cream`.
- **Text (#ffffff):** white, headlines and running text. The site calls it `--color-white`.
- **Primary (#ffffff):** white, the main button and other actions; text on it is #1b1b1b. The site calls it `--color-white`.

## Typography

- **N26** for body text and navigation, weights 400 and 500. Check its license before you use it.
- **N26 Extended** for headings, weight 400. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | N26 Extended | 80px | 400 | 1.1 | 0 | 48px |
| Running text | N26 | 20px | 400 | 1.5 | 0.016em | 16px |
| Small text | N26 | 14px | 500 | 1.43 | 0.019em | same |
| Navigation | N26 | 16px | 400 | 1.5 | 0.019em | same |
| Buttons | N26 | 16px | 500 | 1.5 | 0.019em | same |

## Layout

- Side margin 80px on large screens, 20px on phones.
- Distances follow a 4px grid.
- Most used distances: 4px, 8px, 12px, 16px, 24px and 80px.
- The layout changes at 320px, 835px, 1024px, 1280px and 1624px.

## Elevation & Depth

The design is flat: no drop shadows. Areas are separated by space alone.

## Shapes

- Buttons: fully rounded.
- Radii on the page: full.

## Motion

Links and buttons change state in `300ms cubic-bezier(0.4, 0, 0.2, 1)`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #ffffff, text #1b1b1b, fully rounded, 48px high, 16px weight 500; the page shows it on a picture.
- **Second button:** background #ede7e0, text #003b39, fully rounded, 48px high, 16px weight 500; the page shows it on #faf8f5.
- **Navigation bar:** 73px high, background #faf8f5, stays at the top while scrolling, bottom line 1px solid #d9d9d9.

## Do's and Don'ts

- Do keep #ffffff for the main action on a screen.
- Don't add further colors: the page gets by with the ones above.
- Don't set headlines in bold: the main headline has weight 400.
- Don't add drop shadows.
- Do make buttons fully rounded.
