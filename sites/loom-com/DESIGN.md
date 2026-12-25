---
version: alpha
name: "Loom"
description: "Design system of loom.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#e9f2fe"
  inverse: "#1868db"
  text: "#101214"
  primary: "#1868db"
  on-primary: "#ffffff"
typography:
  display:
    fontFamily: Charlie Display
    fontSize: 63.3px
    fontWeight: 700
    lineHeight: 1.03
  h2:
    fontFamily: Charlie Display
    fontSize: 63.3px
    fontWeight: 700
    lineHeight: 1.03
  h3:
    fontFamily: Charlie Display
    fontSize: 25.3px
    fontWeight: 700
    lineHeight: 1.33
  body:
    fontFamily: Charlie Text
    fontSize: 18.6px
    fontWeight: 400
    lineHeight: 1.65
  small:
    fontFamily: Charlie Text
    fontSize: 15.6px
    fontWeight: 400
    lineHeight: 1.71
  nav:
    fontFamily: Charlie Text
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  button:
    fontFamily: Charlie Text
    fontSize: 15.6px
    fontWeight: 700
    lineHeight: 1.71
  phone:
    display:
      fontFamily: Charlie Display
      fontSize: 35px
      fontWeight: 700
      lineHeight: 1.03
    h2:
      fontFamily: Charlie Display
      fontSize: 35px
      fontWeight: 700
      lineHeight: 1.03
    h3:
      fontFamily: Charlie Display
      fontSize: 22px
      fontWeight: 700
      lineHeight: 1.33
    body:
      fontFamily: Charlie Text
      fontSize: 17px
      fontWeight: 400
      lineHeight: 1.65
rounded:
  sm: 12px
  md: 16px
  lg: 41.7px
  xl: 68.9px
  full: 9999px
spacing:
  xs: 6px
  sm: 8px
  md: 16px
  lg: 23px
  xl: 32px
  2xl: 71px
  3xl: 91px
  gutter: 36px
  container: 1368px
motion:
  state-change:
    duration: 100ms
    timingFunction: ease-in-out
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
  navigation:
    backgroundColor: "{colors.background}"
    height: 150px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 58px
    padding: 16px 23px
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "#000000"
    rounded: "{rounded.full}"
    height: 48px
    padding: 8px 16px
  panel:
    backgroundColor: "{colors.surface}"
  inverse-section:
    backgroundColor: "{colors.inverse}"
---

# Loom

## Overview

Loom has a light interface: cool near-black (#101214) text on white (#ffffff), with vivid blue (#1868db) for actions. Headlines are set in Charlie Display, running text in Charlie Text.

Measured with StyleGrab on https://www.loom.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 78 % of the page. The site calls it `--lns-color-white`.
- **Surface (#e9f2fe):** cool very light gray, panels and cards that sit on the page, about 1 % of the page. The site calls it `--thd-color-blue-10`.
- **Inverse (#1868db):** vivid blue, sections that switch to the opposite tone, about 12 % of the page. The site calls it `--lns-color-blue`.
- **Text (#101214):** cool near-black, headlines and running text. The site calls it `--thd-color-black`.
- **Primary (#1868db):** vivid blue, the main button and other actions; text on it is #ffffff. The site calls it `--lns-color-primary`.

Largest gradient on the page: `linear-gradient(to top, rgb(179, 223, 114), rgba(255, 255, 255, 0))`.

## Typography

- **Charlie Text** for body text and navigation, weights 400 and 700. Check its license before you use it.
- **Charlie Display** for headings, weight 700. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Charlie Display | 63.3px | 700 | 1.03 | 0 | 35px |
| Section headline | Charlie Display | 63.3px | 700 | 1.03 | 0 | 35px |
| Card headline | Charlie Display | 25.3px | 700 | 1.33 | 0 | 22px |
| Running text | Charlie Text | 18.6px | 400 | 1.65 | 0 | 17px |
| Small text | Charlie Text | 15.6px | 400 | 1.71 | 0 | same |
| Navigation | Charlie Text | 16px | 400 | 1.5 | 0 | same |
| Buttons | Charlie Text | 15.6px | 700 | 1.71 | 0 | same |

## Layout

- Content is at most 1368px wide and centered.
- Side margin 36px on large screens, 32px on phones.
- Sections have 111px of space above and below.
- Most used distances: 2px, 6px, 8px, 16px, 23px, 24px, 32px, 36px, 71px, 91px and 111px.
- The layout changes at 426px, 640px, 768px, 1024px, 1280px and 1358px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 2px 6px rgba(0, 0, 0, 0.04), 0 5px 18px rgba(0, 0, 0, 0.06), 0 24px 83px rgba(0, 0, 0, 0.1)`
- `0 3.24px 3.24px rgba(0, 0, 0, 0.25)`
- `0 0 0 5px rgba(255, 255, 255, 0.4), 0 45.612px 86.879px rgba(0, 0, 0, 0.17), 0 13.751px 26.192px rgba(0, 0, 0, 0.11), 0 5.71104px 10.879px rgba(0, 0, 0, 0.09), 0 2.06592px 3.93504px rgba(0, 0, 0, 0.06)`

## Shapes

- Buttons: fully rounded.
- Radii on the page: 12px, 16px, 41.7px, 68.9px and full.

## Motion

Links and buttons change state in `100ms ease-in-out`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #1868db, text #ffffff, fully rounded, 58px high, 15.6px weight 700.
- **Second button:** background #e9f2fe, text #000000, fully rounded, 48px high, 15.6px weight 400.
- **Navigation bar:** 150px high, background #ffffff, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #1868db for the main action on a screen.
- Don't add further colors: the page gets by with the ones above.
- Do keep headlines heavy (weight 700).
- Do make buttons fully rounded.
