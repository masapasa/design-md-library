---
version: alpha
name: "Dribbble"
description: "Design system of dribbble.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#fcf3fb"
  text: "#0d0c22"
  muted: "#524b63"
  border: "#e7e7e9"
  primary: "#0d0c22"
  on-primary: "#ffffff"
  accent-1: "#ea4c89"
typography:
  display:
    fontFamily: Mona Sans
    fontSize: 52px
    fontWeight: 600
    lineHeight: 1.2
  body:
    fontFamily: Mona Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.31
  small:
    fontFamily: Mona Sans
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.21
  nav:
    fontFamily: Mona Sans
    fontSize: 14px
    fontWeight: 600
    lineHeight: 2.14
  button:
    fontFamily: Mona Sans
    fontSize: 14px
    fontWeight: 700
    lineHeight: 1
  phone:
    display:
      fontFamily: Mona Sans
      fontSize: 27px
      fontWeight: 600
      lineHeight: 1.2
    body:
      fontFamily: Mona Sans
      fontSize: 14px
      fontWeight: 400
      lineHeight: 1.31
rounded:
  sm: 4px
  md: 8px
  full: 9999px
spacing:
  xs: 4px
  sm: 5px
  md: 8px
  lg: 12px
  xl: 16px
  2xl: 40px
  gutter: 72px
motion:
  state-change:
    duration: 100ms
    timingFunction: ease
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
  caption:
    textColor: "{colors.muted}"
    typography: "{typography.small}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 49px
    padding: 0 24px
  button-secondary:
    textColor: "{colors.text}"
    rounded: "{rounded.full}"
    height: 32px
    padding: 0 16px
  panel:
    backgroundColor: "{colors.surface}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
  highlight-1:
    backgroundColor: "{colors.accent-1}"
---

# Dribbble

## Overview

Dribbble has a light interface: deep indigo (#0d0c22) text on white (#ffffff). Actions are deep indigo (#0d0c22), so color comes from pictures and small accents. Everything is set in Mona Sans.

Measured with StyleGrab on https://dribbble.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 91 % of the page. The site calls it `--sl-input-background-color`.
- **Surface (#fcf3fb):** cool off-white, panels and cards that sit on the page, about 2 % of the page.
- **Text (#0d0c22):** deep indigo, headlines and running text. The site calls it `--btn-bg-color`.
- **Muted (#524b63):** muted violet, secondary text, captions and labels.
- **Border (#e7e7e9):** very light gray, hairlines between areas.
- **Primary (#0d0c22):** deep indigo, the main button and other actions; text on it is #ffffff. The site calls it `--btn-bg-color`.
- **Accent 1 (#ea4c89):** vivid pink, an accent for highlights and illustrations. The site calls it `--sl-color-primary-500`.

## Typography

- **Mona Sans** for headings, body text and navigation, weights 400, 500, 600, 700 and 800. It is free on Google Fonts.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Mona Sans | 52px | 600 | 1.2 | 0 | 27px |
| Running text | Mona Sans | 16px | 400 | 1.31 | 0 | 14px |
| Small text | Mona Sans | 14px | 500 | 1.21 | 0 | same |
| Navigation | Mona Sans | 14px | 600 | 2.14 | 0 | same |
| Buttons | Mona Sans | 14px | 700 | 1 | 0 | same |

## Layout

- Side margin 72px on large screens, 16px on phones.
- Sections have 40px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 4px, 5px, 8px, 12px and 16px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 3px 6px rgba(0, 0, 0, 0.14)`
- `0 2px 4px rgba(6, 3, 24, 0.1)`

## Shapes

- Buttons: fully rounded.
- Radii on the page: 4px, 8px and full.

## Motion

Links and buttons change state in `100ms ease`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #0d0c22, text #ffffff, fully rounded, 49px high, border 1px solid #0d0c22, 14px weight 700.
- **Second button:** no background, text #0d0c22, fully rounded, 32px high, border 1px solid #e7e7e9, 12px weight 700.

## Do's and Don'ts

- Do keep #0d0c22 for the main action on a screen.
- Do use the accents (#ea4c89) in small areas only.
- Do keep headlines at weight 600, not bolder.
- Do make buttons fully rounded.
