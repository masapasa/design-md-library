---
version: alpha
name: "Coinbase"
description: "Design system of coinbase.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#eef0f3"
  inverse: "#0a0b0d"
  text: "#0a0b0d"
  muted: "#5b616e"
  border: "#dedfe2"
  primary: "#0052ff"
  on-primary: "#ffffff"
  link: "#5b616e"
  accent-1: "#f0616d"
  accent-2: "#27ad75"
  accent-3: "#11206b"
typography:
  display:
    fontFamily: Coinbase Display
    fontSize: 80px
    fontWeight: 400
    lineHeight: 1
  h2:
    fontFamily: Coinbase Display
    fontSize: 44px
    fontWeight: 400
    lineHeight: 1.09
  h3:
    fontFamily: Coinbase Sans
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.4
  body:
    fontFamily: Coinbase Text
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: Coinbase Text
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.54
  nav:
    fontFamily: Coinbase Sans
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.25
  button:
    fontFamily: Coinbase Sans
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.33
  phone:
    display:
      fontFamily: Coinbase Display
      fontSize: 52px
      fontWeight: 400
      lineHeight: 1
    h2:
      fontFamily: Coinbase Display
      fontSize: 36px
      fontWeight: 400
      lineHeight: 1.09
rounded:
  sm: 40px
  md: 56px
  full: 9999px
spacing:
  2xs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 80px
  gutter: 32px
  container: 1200px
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
  link:
    textColor: "{colors.link}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 56px
    padding: 16px 32px
  button-secondary:
    backgroundColor: "{colors.inverse}"
    textColor: "{colors.background}"
    rounded: "{rounded.full}"
    height: 56px
    padding: 16px 32px
  card:
    backgroundColor: "#f7f8f9"
    rounded: "{rounded.md}"
    padding: 32px
  panel:
    backgroundColor: "{colors.surface}"
  inverse-section:
    backgroundColor: "{colors.inverse}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
  highlight-1:
    backgroundColor: "{colors.accent-1}"
  highlight-2:
    backgroundColor: "{colors.accent-2}"
  highlight-3:
    backgroundColor: "{colors.accent-3}"
---

# Coinbase

## Overview

Coinbase has a light interface: cool near-black (#0a0b0d) text on white (#ffffff), with vivid blue (#0052ff) for actions. Headlines are set in Coinbase Display, running text in Coinbase Text.

Measured with StyleGrab on https://www.coinbase.com/en-de on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 38 % of the page.
- **Surface (#eef0f3):** cool very light gray, panels and cards that sit on the page, about 33 % of the page.
- **Inverse (#0a0b0d):** cool near-black, sections that switch to the opposite tone, about 11 % of the page.
- **Text (#0a0b0d):** cool near-black, headlines and running text.
- **Muted (#5b616e):** cool dark gray, secondary text, captions and labels.
- **Border (#dedfe2):** cool very light gray, hairlines between areas.
- **Primary (#0052ff):** vivid blue, the main button and other actions; text on it is #ffffff.
- **Link (#5b616e):** cool dark gray, links in running text.
- **Accent 1 (#f0616d):** vivid red, an accent for highlights and illustrations.
- **Accent 2 (#27ad75):** green, an accent for highlights and illustrations.
- **Accent 3 (#11206b):** navy, an accent for highlights and illustrations.

## Typography

- **Coinbase Text** for body text, weights 400 and 700. Check its license before you use it.
- **Coinbase Sans** for navigation, weights 400 and 600. Check its license before you use it.
- **Coinbase Display** for headings, weight 400. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Coinbase Display | 80px | 400 | 1 | 0 | 52px |
| Section headline | Coinbase Display | 44px | 400 | 1.09 | 0 | 36px |
| Card headline | Coinbase Sans | 20px | 600 | 1.4 | 0 | same |
| Running text | Coinbase Text | 16px | 400 | 1.5 | 0 | same |
| Small text | Coinbase Text | 13px | 400 | 1.54 | 0 | same |
| Navigation | Coinbase Sans | 16px | 600 | 1.25 | 0 | same |
| Buttons | Coinbase Sans | 18px | 600 | 1.33 | 0 | same |

## Layout

- Content is at most 1200px wide and centered.
- Side margin 32px on large screens, 16px on phones.
- Sections have 64px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 4px, 8px, 12px, 16px, 24px, 32px, 48px and 80px.
- The layout changes at 400px, 426px, 550px, 560px, 768px and 1280px.

## Elevation & Depth

The design is flat: no drop shadows. Areas are separated by hairlines in #dedfe2.

## Shapes

- Buttons: fully rounded.
- Cards: 56px radius.
- Radii on the page: 40px, 56px and full.

## Motion

Links and buttons change state in `200ms ease-in-out`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #0052ff, text #ffffff, fully rounded, 56px high, 18px weight 600.
- **Second button:** background #0a0b0d, text #ffffff, fully rounded, 56px high, 18px weight 600.
- **Card:** background #f7f8f9, 56px radius, 32px padding.

## Do's and Don'ts

- Do keep #0052ff for the main action on a screen.
- Do use the accents (#f0616d, #27ad75 and #11206b) in small areas only.
- Don't set headlines in bold: the main headline has weight 400.
- Don't add drop shadows.
- Do make buttons fully rounded.
