---
version: alpha
name: "Square"
description: "Design system of squareup.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#f7f6f5"
  inverse: "#000000"
  text: "#000000"
  muted: "#707070"
  border: "#cccccc"
  primary: "#006aff"
  on-primary: "#ffffff"
typography:
  display:
    fontFamily: Cash Sans
    fontSize: 81px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: -0.036em
  h2:
    fontFamily: Cash Sans
    fontSize: 40px
    fontWeight: 400
    lineHeight: 1.13
    letterSpacing: -0.02em
  h3:
    fontFamily: Cash Sans
    fontSize: 24px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: -0.01em
  body:
    fontFamily: Cash Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0.02em
  small:
    fontFamily: Cash Sans
    fontSize: 12px
    fontWeight: 400
    letterSpacing: 0.02em
  nav:
    fontFamily: Cash Sans
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
  phone:
    display:
      fontFamily: Cash Sans
      fontSize: 56px
      fontWeight: 400
      lineHeight: 1
    h2:
      fontFamily: Cash Sans
      fontSize: 32px
      fontWeight: 400
      lineHeight: 1.13
rounded:
  sm: 10px
  md: 24px
spacing:
  2xs: 9px
  xs: 12px
  sm: 18px
  md: 30px
  lg: 40px
  xl: 60px
  2xl: 80px
  3xl: 120px
  gutter: 20px
motion:
  state-change:
    duration: 100ms
    timingFunction: linear
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
  caption:
    textColor: "{colors.muted}"
    typography: "{typography.small}"
  navigation:
    backgroundColor: "{colors.inverse}"
    height: 72px
    typography: "{typography.nav}"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: 15px
  input:
    backgroundColor: "{colors.inverse}"
    textColor: "{colors.background}"
    rounded: "{rounded.sm}"
    height: 45px
    padding: 0 16px
  panel:
    backgroundColor: "{colors.surface}"
  inverse-section:
    backgroundColor: "{colors.inverse}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
---

# Square

## Overview

Square has a light interface: black (#000000) text on white (#ffffff), with vivid blue (#006aff) for actions. Everything is set in Cash Sans.

Measured with StyleGrab on https://squareup.com/us/en on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 18 % of the page. The site calls it `--color-white`.
- **Surface (#f7f6f5):** off-white, panels and cards that sit on the page, about 8 % of the page. The site calls it `--color-accent`.
- **Inverse (#000000):** black, sections that switch to the opposite tone, about 74 % of the page. The site calls it `--color-black`.
- **Text (#000000):** black, headlines and running text. The site calls it `--color-text`.
- **Muted (#707070):** dark gray, secondary text, captions and labels. The site calls it `--color-text-muted`.
- **Border (#cccccc):** light gray, hairlines between areas. The site calls it `--border-color`.
- **Primary (#006aff):** vivid blue, the strongest color of the brand on this page; text on it is #ffffff. The site calls it `--onetrust-primary-button-bg-color`.

Largest gradient on the page: `linear-gradient(rgb(255, 255, 255) 0%, rgb(255, 255, 255) 50%, rgb(0, 0, 0) 50%, rgba(0, 0, 0, 0))`.

## Typography

- **Cash Sans** for headings, body text and navigation, weight 400. Check its license before you use it.
- **Square Sans Text** for small parts of the page, weights 400 and 500. Check its license before you use it.
- **Cash Sans Mono** for small parts of the page, weight 400. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Cash Sans | 81px | 400 | 1 | -0.036em | 56px |
| Section headline | Cash Sans | 40px | 400 | 1.13 | -0.02em | 32px |
| Card headline | Cash Sans | 24px | 400 | 1.2 | -0.01em | same |
| Running text | Cash Sans | 14px | 400 | 1.5 | 0.02em | same |
| Small text | Cash Sans | 12px | 400 | normal | 0.02em | same |
| Navigation | Cash Sans | 15px | 400 | 1.5 | 0 | same |

## Layout

- Side margin 20px.
- Sections have 80px of space above and below.
- Distances follow a 5px grid.
- Most used distances: 3px, 9px, 10px, 12px, 18px, 20px, 30px, 40px, 60px, 80px and 120px.
- The layout changes at 374px, 550px, 740px, 1024px, 1280px and 1680px.

## Elevation & Depth

The design is flat: no drop shadows. Areas are separated by hairlines in #cccccc.

## Shapes

- Cards: 24px radius.
- Text fields: 10px radius.
- Radii on the page: 10px and 24px.

## Motion

Links and buttons change state in `100ms linear`. Honour `prefers-reduced-motion`.

## Components

- **Card:** background #f7f6f5, 24px radius, 15px padding.
- **Text field:** background #000000, 10px radius, 45px high, border 1px solid #707070.
- **Navigation bar:** 72px high, background #000000.

## Do's and Don'ts

- Do keep #006aff for the main action on a screen.
- Don't add further colors: the page gets by with the ones above.
- Don't set headlines in bold: the main headline has weight 400.
- Do tighten large headlines (-0.036em); leave running text at normal spacing.
- Don't add drop shadows.
