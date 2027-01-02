---
version: alpha
name: "Squarespace"
description: "Design system of squarespace.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#000000"
  inverse: "#ffffff"
  text: "#ffffff"
  muted: "#898989"
  primary: "#ffffff"
  on-primary: "#000000"
typography:
  display:
    fontFamily: Clarkson
    fontSize: 64px
    fontWeight: 300
    lineHeight: 1.04
    letterSpacing: -0.06em
  h2:
    fontFamily: Clarkson
    fontSize: 40px
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: -0.04em
  h3:
    fontFamily: Clarkson
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.01em
  body:
    fontFamily: Clarkson
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: -0.001em
  small:
    fontFamily: Clarkson
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.4
  nav:
    fontFamily: Clarkson
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1
  button:
    fontFamily: Clarkson
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1
  phone:
    display:
      fontFamily: Clarkson
      fontSize: 42.4px
      fontWeight: 300
      lineHeight: 1.04
    h2:
      fontFamily: Clarkson
      fontSize: 26px
      fontWeight: 400
      lineHeight: 1.08
    h3:
      fontFamily: Clarkson
      fontSize: 18px
      fontWeight: 500
      lineHeight: 1.2
rounded:
  sm: 4px
  md: 8px
  full: 9999px
spacing:
  2xs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 23px
  xl: 30px
  2xl: 40px
  3xl: 77px
  gutter: 40px
  container: 893px
motion:
  state-change:
    duration: 300ms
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
    height: 80px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    height: 60px
    padding: 23px 28px
  card:
    backgroundColor: "#2f2f2f"
    rounded: "{rounded.md}"
    padding: 24px
  input:
    backgroundColor: "#333333"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    height: 62px
  inverse-section:
    backgroundColor: "{colors.inverse}"
---

# Squarespace

## Overview

Squarespace has a dark interface: white (#ffffff) text on black (#000000). Actions are white (#ffffff), so color comes from pictures and small accents. Everything is set in Clarkson.

Measured with StyleGrab on https://www.squarespace.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#000000):** black, the page itself, about 75 % of the page. The site calls it `--primitive-black`.
- **Inverse (#ffffff):** white, sections that switch to the opposite tone, about 24 % of the page. The site calls it `--primitive-white`.
- **Text (#ffffff):** white, headlines and running text. The site calls it `--cta-primary-fg`.
- **Muted (#898989):** gray, secondary text, captions and labels. The site calls it `--color-gray-500`.
- **Primary (#ffffff):** white, the main button and other actions; text on it is #000000. The site calls it `--primitive-white`.

Largest gradient on the page: `linear-gradient(rgba(0, 0, 0, 0) 85%, rgb(0, 0, 0) 100%)`.

## Typography

- **Clarkson** for headings, body text and navigation, weights 400 and 500. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Clarkson | 64px | 300 | 1.04 | -0.06em | 42.4px |
| Section headline | Clarkson | 40px | 400 | 1.08 | -0.04em | 26px |
| Card headline | Clarkson | 20px | 500 | 1.2 | -0.01em | 18px |
| Running text | Clarkson | 15px | 400 | 1.4 | -0.001em | same |
| Small text | Clarkson | 12px | 400 | 1.4 | 0 | same |
| Navigation | Clarkson | 14px | 500 | 1 | 0 | same |
| Buttons | Clarkson | 14px | 500 | 1 | 0 | same |

## Layout

- Content is at most 893px wide and centered.
- Side margin 40px on large screens, 16px on phones.
- Sections have 120px of space above and below.
- Distances follow a 8px grid.
- Most used distances: 4px, 8px, 12px, 16px, 23px, 24px, 30px, 32px, 40px, 77px and 120px.

## Elevation & Depth

The design is flat: no drop shadows. Areas are separated by space alone.

## Shapes

- Buttons: 4px radius.
- Cards: 8px radius.
- Text fields: 8px radius.
- Radii on the page: 4px, 8px and full.

## Motion

Links and buttons change state in `300ms ease`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #ffffff, text #000000, 4px radius, 60px high, 14px weight 500, capital letters.
- **Card:** background #2f2f2f, 8px radius, 24px padding.
- **Text field:** background #333333, 8px radius, 62px high; in focus 2px solid #087bb5.
- **Navigation bar:** 80px high, background #000000, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #ffffff for the main action on a screen.
- Don't add further colors: the page gets by with the ones above.
- Don't set headlines in bold: the main headline has weight 300.
- Do tighten large headlines (-0.06em); leave running text at normal spacing.
- Don't add drop shadows.
- Do round buttons by 4px, not more.
- Don't copy this one: placeholder in a field (#898989 on #333333) has a contrast of 3.61 : 1, below the 4.5 : 1 that WCAG AA asks for small text; #9b9b9b would pass.
