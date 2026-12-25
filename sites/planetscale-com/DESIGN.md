---
version: alpha
name: "PlanetScale"
description: "Design system of planetscale.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#fafafa"
  text: "#000000"
  muted: "#414141"
  primary: "#f35815"
  on-primary: "#ffffff"
  link: "#0b6ec5"
  accent-1: "#fbca00"
  dark:
    background: "#111111"
    text: "#e1e1e1"
    heading: "#ffffff"
    muted: "#a1a1a1"
    primary: "#f35815"
    on-primary: "#ffffff"
    link: "#47b7f8"
typography:
  display:
    fontFamily: ui-monospace
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.5
  body:
    fontFamily: ui-monospace
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: ui-monospace
    fontSize: 11px
    fontWeight: 400
    lineHeight: 1.27
  nav:
    fontFamily: ui-monospace
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.5
  button:
    fontFamily: ui-monospace
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1
  code:
    fontFamily: ui-monospace
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.25
rounded:
  none: 0px
spacing:
  xs: 4px
  sm: 8px
  md: 10px
  lg: 16px
  xl: 24px
  2xl: 40px
  container: 1072px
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
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    height: 32px
    padding: 0 8px
  button-secondary:
    textColor: "{colors.muted}"
    rounded: "{rounded.none}"
    height: 32px
    padding: 0 8px
  card:
    backgroundColor: "{colors.background}"
    rounded: "{rounded.none}"
  highlight-1:
    backgroundColor: "{colors.accent-1}"
  page-dark:
    backgroundColor: "{colors.dark.background}"
    textColor: "{colors.dark.text}"
  panel-dark:
    textColor: "{colors.dark.muted}"
  button-primary-dark:
    backgroundColor: "{colors.dark.primary}"
    textColor: "{colors.dark.on-primary}"
  link-dark:
    textColor: "{colors.dark.link}"
  heading-dark:
    textColor: "{colors.dark.heading}"
---

# PlanetScale

## Overview

PlanetScale has a light interface: black (#000000) text on off-white (#fafafa), with vivid red-orange (#f35815) for actions. Everything is set in System monospace. There is a dark theme too, which follows the visitor's system setting.

Measured with StyleGrab on https://planetscale.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#fafafa):** off-white, the page itself, about 100 % of the page. The site calls it `--bg-primary`.
- **Text (#000000):** black, headlines and running text. The site calls it `--text-contrast`.
- **Muted (#414141):** dark gray, secondary text, captions and labels. The site calls it `--text-primary`.
- **Primary (#f35815):** vivid red-orange, the main button and other actions; text on it is #ffffff. The site calls it `--orange-500`.
- **Link (#0b6ec5):** blue, links in running text. The site calls it `--blue-600`.
- **Accent 1 (#fbca00):** vivid yellow, an accent for highlights and illustrations. The site calls it `--color-neki`.

### Dark theme

- **Background (#111111):** near-black.
- **Text (#e1e1e1):** very light gray.
- **Heading (#ffffff):** white.
- **Muted (#a1a1a1):** gray.
- **Primary (#f35815):** vivid red-orange.
- **Link (#47b7f8):** blue.

Largest gradient on the page: `repeating-linear-gradient(0deg, rgb(65, 65, 65), rgb(65, 65, 65) 12px, rgba(0, 0, 0, 0) 12px, rgba(0, 0, 0, 0) 16px), repeating-linear-gradient(90deg, rgb(65, 65, 65), rgb(65, 65, 65) 12px, rgba(0, 0, 0, 0) 12px, rgba(0, 0, 0, 0) 16px), repeating-linear-gradient(rgb(65, 65, 65), rgb(65, 65, 65) 12px, rgba(0, 0, 0, 0) 12px, rgba(0, 0, 0, 0) 16px), repeating-linear-gradient(270deg, rgb(65, 65, 65), rgb(65, 65, 65) 12px, rgba(0, 0, 0, 0) 12px, rgba(0, 0, 0, 0) 16px)`.

## Typography

- **System monospace** for headings, body text, code and navigation, weights 400, 500, 600 and 700. The visitor's own system font.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | System monospace | 16px | 700 | 1.5 | 0 | same |
| Running text | System monospace | 16px | 400 | 1.5 | 0 | same |
| Small text | System monospace | 11px | 400 | 1.27 | 0 | same |
| Navigation | System monospace | 16px | 600 | 1.5 | 0 | same |
| Buttons | System monospace | 16px | 600 | 1 | 0 | same |
| Code | System monospace | 16px | 500 | 1.25 | 0 | same |

## Layout

- Content is at most 1072px wide and centered.
- Distances follow a 8px grid.
- Most used distances: 4px, 8px, 10px, 12px, 16px, 24px, 40px and 48px.
- The layout changes at 480px, 640px, 768px, 1024px, 1280px and 1536px.

## Elevation & Depth

The design is flat: no drop shadows. Areas are separated by space alone.

## Shapes

- Buttons: square.
- Cards: square.

## Motion

Links and buttons change state in `150ms ease`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #f35815, text #ffffff, square, 32px high, 16px weight 600.
- **Second button:** no background, text #414141, square, 32px high, border 2px solid #f35815, 16px weight 600.
- **Card:** background #fafafa, square, border 1px solid #414141.

## Do's and Don'ts

- Do keep #f35815 for the main action on a screen.
- Do use the accents (#fbca00) in small areas only.
- Do keep headlines heavy (weight 700).
- Don't add drop shadows.
- Do keep the corners of buttons square.
- Don't copy this one: main button (#ffffff on #f35815) has a contrast of 3.38 : 1, below the 4.5 : 1 that WCAG AA asks for small text; with #d04809 as the background it would pass.
