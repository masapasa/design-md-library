---
version: alpha
name: "Signal"
description: "Design system of signal.org, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#f6f6f6"
  inverse: "#3c3744"
  text: "#1b1b1b"
  muted: "#404654"
  border: "#ebeaeb"
  primary: "#2c6bed"
  on-primary: "#ffffff"
  link: "#3b45fd"
  accent-1: "#9dbbf8"
typography:
  display:
    fontFamily: Inter
    fontSize: 60px
    fontWeight: 800
    lineHeight: 1.07
  h2:
    fontFamily: Inter
    fontSize: 40px
    fontWeight: 800
    lineHeight: 1.1
  h3:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: 800
    lineHeight: 1.14
  body:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.4
  small:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.38
  nav:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  button:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.5
  phone:
    display:
      fontFamily: Inter
      fontSize: 40px
      fontWeight: 800
      lineHeight: 1.07
    h2:
      fontFamily: Inter
      fontSize: 28px
      fontWeight: 800
      lineHeight: 1.1
    body:
      fontFamily: Inter
      fontSize: 16px
      fontWeight: 400
      lineHeight: 1.4
rounded:
  sm: 8px
  md: 16px
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  2xl: 30px
  3xl: 48px
  gutter: 48px
motion:
  state-change:
    duration: 294ms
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
    height: 89px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    height: 40px
    padding: 8px 16px
  button-primary-hover:
    backgroundColor: "#1851b4"
  button-secondary:
    textColor: "{colors.primary}"
    rounded: "{rounded.sm}"
    height: 50px
    padding: 9px 19px
  card:
    backgroundColor: "{colors.background}"
    rounded: "{rounded.md}"
    padding: 30px
  panel:
    backgroundColor: "{colors.surface}"
  inverse-section:
    backgroundColor: "{colors.inverse}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
  highlight-1:
    backgroundColor: "{colors.accent-1}"
---

# Signal

## Overview

Signal has a light interface: near-black (#1b1b1b) text on white (#ffffff), with vivid blue (#2c6bed) for actions. Everything is set in Inter.

Measured with StyleGrab on https://signal.org/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 67 % of the page. The site calls it `--bulma-white`.
- **Surface (#f6f6f6):** off-white, panels and cards that sit on the page, about 9 % of the page.
- **Inverse (#3c3744):** cool near-black, sections that switch to the opposite tone, about 10 % of the page.
- **Text (#1b1b1b):** near-black, headlines and running text. The site calls it `--bulma-body-color`.
- **Muted (#404654):** cool dark gray, secondary text, captions and labels. The site calls it `--bulma-text`.
- **Border (#ebeaeb):** very light gray, hairlines between areas.
- **Primary (#2c6bed):** vivid blue, the main button and other actions; text on it is #ffffff.
- **Link (#3b45fd):** vivid indigo, links in running text.
- **Accent 1 (#9dbbf8):** blue, an accent for highlights and illustrations.

## Typography

- **Inter** for headings, body text and navigation, weights 400, 600 and 800. It is free on Google Fonts.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Inter | 60px | 800 | 1.07 | 0 | 40px |
| Section headline | Inter | 40px | 800 | 1.1 | 0 | 28px |
| Card headline | Inter | 28px | 800 | 1.14 | 0 | same |
| Running text | Inter | 20px | 400 | 1.4 | 0 | 16px |
| Small text | Inter | 16px | 400 | 1.38 | 0 | same |
| Navigation | Inter | 16px | 400 | 1.5 | 0 | same |
| Buttons | Inter | 16px | 600 | 1.5 | 0 | same |

## Layout

- Side margin 48px on large screens, 12px on phones.
- Sections have 48px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 4px, 8px, 12px, 16px, 18px, 24px, 30px, 32px and 48px.
- The layout changes at 769px, 1024px, 1216px and 1408px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 4px 12px rgba(0, 0, 0, 0.12), 0 0 2px rgba(0, 0, 0, 0.08)`
- `0 1.25px 2.5px rgba(51, 51, 51, 0.05), 0 2.5px 5px rgba(51, 51, 51, 0.05)`

## Shapes

- Buttons: 8px radius.
- Cards: 16px radius.
- Radii on the page: 8px and 16px.

## Motion

Links and buttons change state in `294ms ease`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #2c6bed, text #ffffff, 8px radius, 40px high, 16px weight 600; on hover background #1851b4.
- **Second button:** no background, text #2c6bed, 8px radius, 50px high, border 2px solid #2c6bed, 20px weight 600.
- **Card:** background #ffffff, 16px radius, shadow `0 4px 12px rgba(0, 0, 0, 0.12), 0 0 2px rgba(0, 0, 0, 0.08)`, 30px padding.
- **Navigation bar:** 89px high, background #ffffff, stays at the top while scrolling, bottom line 1px solid #ebeaeb.

## Do's and Don'ts

- Do keep #2c6bed for the main action on a screen.
- Do use the accents (#9dbbf8) in small areas only.
- Do keep headlines heavy (weight 800).
- Do round buttons by 8px, not more.
