---
version: alpha
name: "Adyen"
description: "Design system of adyen.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#f5f6f7"
  inverse: "#001222"
  text: "#001222"
  muted: "#636f7a"
  border: "#ecedef"
  primary: "#00d16a"
  on-primary: "#001222"
typography:
  display:
    fontFamily: Adyen
    fontSize: 32px
    fontWeight: 484
    lineHeight: 1.18
  h2:
    fontFamily: Adyen
    fontSize: 32px
    fontWeight: 484
    lineHeight: 1.18
  h3:
    fontFamily: Adyen
    fontSize: 20px
    fontWeight: 496
    lineHeight: 1.3
  body:
    fontFamily: Adyen
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.34
  small:
    fontFamily: Adyen Mono
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.12
  button:
    fontFamily: Adyen
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.34
  phone:
    display:
      fontFamily: Adyen
      fontSize: 30px
      fontWeight: 484
      lineHeight: 1.18
    h2:
      fontFamily: Adyen
      fontSize: 30px
      fontWeight: 484
      lineHeight: 1.18
    h3:
      fontFamily: Adyen
      fontSize: 18.8px
      fontWeight: 496
      lineHeight: 1.3
    body:
      fontFamily: Adyen
      fontSize: 15px
      fontWeight: 400
      lineHeight: 1.34
rounded:
  sm: 5px
  md: 6px
spacing:
  2xs: 6px
  xs: 8px
  sm: 12px
  md: 23px
  lg: 48px
  xl: 70px
  2xl: 192px
  3xl: 240px
  gutter: 24px
motion:
  state-change:
    duration: 300ms
    timingFunction: cubic-bezier(0.4, 0, 0.2, 1)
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
    height: 64px
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    height: 48px
    padding: 0 16px
  panel:
    backgroundColor: "{colors.surface}"
  inverse-section:
    backgroundColor: "{colors.inverse}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
---

# Adyen

## Overview

Adyen has a light interface: navy (#001222) text on white (#ffffff), with vivid green (#00d16a) for actions. Everything is set in Adyen.

Measured with StyleGrab on https://www.adyen.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 39 % of the page. The site calls it `--color-white`.
- **Surface (#f5f6f7):** off-white, panels and cards that sit on the page, about 6 % of the page.
- **Inverse (#001222):** navy, sections that switch to the opposite tone, about 43 % of the page. The site calls it `--color-black`.
- **Text (#001222):** navy, headlines and running text. The site calls it `--main-solid`.
- **Muted (#636f7a):** cool dark gray, secondary text, captions and labels. The site calls it `--color-black-1800`.
- **Border (#ecedef):** very light gray, hairlines between areas. The site calls it `--color-black-200`.
- **Primary (#00d16a):** vivid green, the main button and other actions; text on it is #001222. The site calls it `--active-primary`.

Largest gradient on the page: `radial-gradient(oklab(0.175542 -0.0189601 -0.0389445 / 0.7) 0%, rgba(0, 0, 0, 0) 100%)`.

## Typography

- **Adyen** for headings and body text, weights 400, 436, 484, 496 and 500. Check its license before you use it.
- **Adyen Mono** for small parts of the page, weight 500. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Adyen | 32px | 484 | 1.18 | 0 | 30px |
| Section headline | Adyen | 32px | 484 | 1.18 | 0 | 30px |
| Card headline | Adyen | 20px | 496 | 1.3 | 0 | 18.8px |
| Running text | Adyen | 16px | 400 | 1.34 | 0 | 15px |
| Small text | Adyen Mono | 12px | 500 | 1.12 | 0 | same |
| Buttons | Adyen | 16px | 500 | 1.34 | 0 | same |

## Layout

- Side margin 24px on large screens, 20px on phones.
- Sections have 240px of space above and below.
- Distances follow a 8px grid.
- Most used distances: 6px, 7px, 8px, 12px, 14px, 23px, 24px, 48px, 70px and 192px.
- The layout changes at 320px, 768px, 1024px, 1224px, 1280px and 1655px.

## Elevation & Depth

The design is flat: no drop shadows. Areas are separated by hairlines in #ecedef.

## Shapes

- Buttons: 6px radius.
- Radii on the page: 5px and 6px.

## Motion

Links and buttons change state in `300ms cubic-bezier(0.4, 0, 0.2, 1)`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #00d16a, text #001222, 6px radius, 48px high, 16px weight 500; the page shows it on a picture.
- **Navigation bar:** 64px high, background #001222, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #00d16a for the main action on a screen.
- Don't add further colors: the page gets by with the ones above.
- Do keep headlines at weight 484, not bolder.
- Don't add drop shadows.
- Do round buttons by 6px, not more.
