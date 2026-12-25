---
version: alpha
name: "Strava"
description: "Design system of strava.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#fafafa"
  text: "#000000"
  muted: "#43423f"
  border: "#fafafa"
  primary: "#fc5200"
  on-primary: "#ffffff"
  link: "#0060d0"
typography:
  display:
    fontFamily: Boathouse
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1
  body:
    fontFamily: Boathouse
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1
  small:
    fontFamily: Boathouse
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.5
  nav:
    fontFamily: Boathouse
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.3
  button:
    fontFamily: Boathouse
    fontSize: 16px
    fontWeight: 600
rounded:
  md: 4px
spacing:
  xs: 4px
  sm: 8px
  md: 10px
  lg: 20px
  xl: 26px
  2xl: 50px
  3xl: 64px
  gutter: 64px
motion:
  state-change:
    duration: 150ms
    timingFunction: ease
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
  caption:
    textColor: "{colors.muted}"
    typography: "{typography.small}"
  link:
    textColor: "{colors.link}"
  navigation:
    backgroundColor: "{colors.background}"
    height: 73px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    height: 43px
    padding: 10px 50px
  button-primary-hover:
    backgroundColor: "#dd4800"
  button-secondary:
    textColor: "#21211f"
    rounded: "{rounded.md}"
    height: 43px
    padding: 10px 50px
  panel:
    backgroundColor: "{colors.surface}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
---

# Strava

## Overview

Strava has a light interface: black (#000000) text on white (#ffffff), with vivid red-orange (#fc5200) for actions. Everything is set in Boathouse.

Measured with StyleGrab on https://www.strava.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 35 % of the page. The site calls it `--color-corewhite`.
- **Surface (#fafafa):** off-white, panels and cards that sit on the page, about 63 % of the page. The site calls it `--color-coren7`.
- **Text (#000000):** black, headlines and running text. The site calls it `--color-coreasphalt`.
- **Muted (#43423f):** warm dark gray, secondary text, captions and labels. The site calls it `--color-extendedneutraln2`.
- **Border (#fafafa):** off-white, hairlines between areas. The site calls it `--color-coren7`.
- **Primary (#fc5200):** vivid red-orange, the main button and other actions; text on it is #ffffff. The site calls it `--color-coreo3`.
- **Link (#0060d0):** vivid blue, links in running text. The site calls it `--color-extendedblueb3`.

## Typography

- **Boathouse** for headings, body text and navigation, weights 400 and 600. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Boathouse | 32px | 600 | 1 | 0 | same |
| Running text | Boathouse | 14px | 400 | 1 | 0 | same |
| Small text | Boathouse | 12px | 400 | 1.5 | 0 | same |
| Navigation | Boathouse | 16px | 400 | 1.3 | 0 | same |
| Buttons | Boathouse | 16px | 600 | normal | 0 | same |

## Layout

- Side margin 64px on large screens, 78px on phones.
- Sections have 64px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 4px, 8px, 10px, 12px, 20px, 24px, 26px, 32px, 50px and 64px.

## Elevation & Depth

The design is flat: no drop shadows. Areas are separated by hairlines in #fafafa.

## Shapes

- Buttons: 4px radius.
- Radii on the page: 4px.

## Motion

Links and buttons change state in `150ms ease`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #fc5200, text #ffffff, 4px radius, 43px high, border 1px solid #fc5200, 16px weight 600; on hover background #dd4800 and border 1px solid #dd4800.
- **Second button:** no background, text #21211f, 4px radius, 43px high, border 1px solid #64635e, 16px weight 600.
- **Navigation bar:** 73px high, background #ffffff, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #fc5200 for the main action on a screen.
- Don't add further colors: the page gets by with the ones above.
- Do keep headlines at weight 600, not bolder.
- Don't add drop shadows.
- Do round buttons by 4px, not more.
- Don't copy this one: main button (#ffffff on #fc5200) has a contrast of 3.31 : 1, below the 4.5 : 1 that WCAG AA asks for small text; with #d3460c as the background it would pass.
