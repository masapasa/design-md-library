---
version: alpha
name: "NASA"
description: "Design system of nasa.gov, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#f6f6f6"
  inverse: "#000000"
  text: "#1b1b1b"
  muted: "#58585b"
  border: "#f6f6f6"
  primary: "#d83933"
  on-primary: "#ffffff"
  accent-1: "#f64137"
typography:
  display:
    fontFamily: Inter
    fontSize: 72px
    fontWeight: 700
    lineHeight: 1.05
  h2:
    fontFamily: Inter
    fontSize: 40px
    fontWeight: 700
    lineHeight: 1
  h3:
    fontFamily: Inter
    fontSize: 29px
    fontWeight: 700
    lineHeight: 1.05
  h4:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.05
  body:
    fontFamily: Public Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.65
  small:
    fontFamily: Inter
    fontSize: 14.4px
    fontWeight: 400
    lineHeight: 1.2
  nav:
    fontFamily: Inter
    fontSize: 17.6px
    fontWeight: 600
    lineHeight: 1
  button:
    fontFamily: Inter
    fontSize: 22.1px
    fontWeight: 700
    lineHeight: 1
  phone:
    display:
      fontFamily: Inter
      fontSize: 35.2px
      fontWeight: 700
      lineHeight: 1.05
    h2:
      fontFamily: Inter
      fontSize: 24px
      fontWeight: 700
      lineHeight: 1
    h3:
      fontFamily: Inter
      fontSize: 22px
      fontWeight: 700
      lineHeight: 1.05
    h4:
      fontFamily: Inter
      fontSize: 14px
      fontWeight: 700
      lineHeight: 1.05
    body:
      fontFamily: Public Sans
      fontSize: 14.4px
      fontWeight: 400
      lineHeight: 1.65
rounded:
  none: 0px
  md: 4px
  full: 9999px
spacing:
  2xs: 4px
  xs: 8px
  sm: 11px
  md: 16px
  lg: 20px
  xl: 29px
  2xl: 40px
  3xl: 72px
  gutter: 24px
motion:
  state-change:
    duration: 200ms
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
    backgroundColor: "{colors.inverse}"
    height: 86px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    height: 46px
    padding: 12px 20px
  button-primary-hover:
    backgroundColor: "#b50909"
  card:
    backgroundColor: "{colors.inverse}"
    rounded: "{rounded.none}"
  input:
    backgroundColor: "{colors.inverse}"
    textColor: "{colors.background}"
    rounded: "{rounded.none}"
    height: 32px
    padding: 0 8px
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

# NASA

## Overview

NASA has a light interface: near-black (#1b1b1b) text on white (#ffffff), with vivid red (#d83933) for actions. Headlines are set in Inter, running text in Public Sans.

Measured with StyleGrab on https://www.nasa.gov/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 51 % of the page.
- **Surface (#f6f6f6):** off-white, panels and cards that sit on the page, about 18 % of the page.
- **Inverse (#000000):** black, sections that switch to the opposite tone, about 21 % of the page.
- **Text (#1b1b1b):** near-black, headlines and running text.
- **Muted (#58585b):** cool dark gray, secondary text, captions and labels.
- **Border (#f6f6f6):** off-white, hairlines between areas.
- **Primary (#d83933):** vivid red, the main button and other actions; text on it is #ffffff.
- **Accent 1 (#f64137):** vivid red, an accent for highlights and illustrations.

Largest gradient on the page: `linear-gradient(65.99deg, rgb(0, 0, 0), rgba(0, 0, 0, 0) 99.04%)`.

## Typography

- **Public Sans** for body text, weights 400, 600 and 700. It is free on Google Fonts.
- **Inter** for headings and navigation, weights 400, 600, 700 and 800. It is free on Google Fonts.
- **DM Mono** for small parts of the page, weight 500. It is free on Google Fonts.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Inter | 72px | 700 | 1.05 | 0 | 35.2px |
| Section headline | Inter | 40px | 700 | 1 | 0 | 24px |
| Card headline | Inter | 29px | 700 | 1.05 | 0 | 22px |
| Small headline | Inter | 16px | 700 | 1.05 | 0 | 14px |
| Running text | Public Sans | 16px | 400 | 1.65 | 0 | 14.4px |
| Small text | Inter | 14.4px | 400 | 1.2 | 0 | same |
| Navigation | Inter | 17.6px | 600 | 1 | 0 | same |
| Buttons | Inter | 22.1px | 700 | 1 | 0 | same |

## Layout

- Side margin 24px.
- Sections have 72px of space above and below.
- Distances follow a 8px grid.
- Most used distances: 4px, 8px, 11px, 12px, 16px, 20px, 24px, 29px, 32px, 40px and 72px.
- The layout changes at 480px, 640px, 800px, 1024px, 1200px and 1400px.

## Elevation & Depth

The design is flat: no drop shadows. Areas are separated by hairlines in #f6f6f6.

## Shapes

- Buttons: 4px radius.
- Cards: square.
- Text fields: square.
- Radii on the page: 4px and full.

## Motion

Links and buttons change state in `200ms ease`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #d83933, text #ffffff, 4px radius, 46px high, 22.1px weight 700; the page shows it on a picture; on hover background #b50909.
- **Card:** background #000000, square, border 1px solid #333333.
- **Text field:** background #000000, square, 32px high, border 1px solid #565c65; in focus 4px solid #2491ff.
- **Navigation bar:** 86px high, background #000000.

## Do's and Don'ts

- Do keep #d83933 for the main action on a screen.
- Do use the accents (#f64137) in small areas only.
- Do keep headlines heavy (weight 700).
- Don't add drop shadows.
- Do round buttons by 4px, not more.
