---
version: alpha
name: "Astro"
description: "Design system of astro.build, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#060913"
  surface: "#0d0f14"
  text: "#ffffff"
  muted: "#bfc1c9"
  border: "#1f232e"
  primary: "#ffffff"
  on-primary: "#7545f6"
  accent-1: "#4af2c8"
  accent-2: "#ffd493"
  accent-3: "#3178c6"
  accent-4: "#54b9ff"
  accent-5: "#acafff"
typography:
  display:
    fontFamily: Obviously
    fontSize: 48px
    fontWeight: 700
    lineHeight: 1.1
  h2:
    fontFamily: Obviously
    fontSize: 30px
    fontWeight: 700
    lineHeight: 1.2
  h3:
    fontFamily: Obviously
    fontSize: 20px
    fontWeight: 700
    lineHeight: 1.4
  h4:
    fontFamily: system-ui
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.5
  body:
    fontFamily: system-ui
    fontSize: 16px
    fontWeight: 300
    lineHeight: 1.5
  small:
    fontFamily: system-ui
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.81
  nav:
    fontFamily: system-ui
    fontSize: 16px
    fontWeight: 300
    lineHeight: 1.5
  button:
    fontFamily: system-ui
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  code:
    fontFamily: ui-monospace
    fontSize: 13.6px
    fontWeight: 400
    lineHeight: 1.65
  phone:
    display:
      fontFamily: Obviously
      fontSize: 30px
      fontWeight: 700
      lineHeight: 1.1
    h2:
      fontFamily: Obviously
      fontSize: 24px
      fontWeight: 700
      lineHeight: 1.2
    h3:
      fontFamily: Obviously
      fontSize: 16px
      fontWeight: 700
      lineHeight: 1.4
    body:
      fontFamily: system-ui
      fontSize: 14px
      fontWeight: 300
      lineHeight: 1.5
rounded:
  sm: 4px
  md: 8px
  lg: 12px
  xl: 16px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 20px
  2xl: 32px
  3xl: 48px
  gutter: 32px
motion:
  state-change:
    duration: 300ms
    timingFunction: cubic-bezier(0, 0, 0.2, 1)
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
  caption:
    textColor: "{colors.muted}"
    typography: "{typography.small}"
  navigation:
    backgroundColor: "#080b13"
    height: 80px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 42px
    padding: 8px 16px
  button-primary-hover:
    backgroundColor: "#f4f8fb"
  button-secondary:
    backgroundColor: "#11141b"
    textColor: "{colors.muted}"
    rounded: "{rounded.full}"
    height: 42px
    padding: 8px 16px
  card:
    backgroundColor: "#0c0f19"
    rounded: "{rounded.xl}"
    padding: 24px
  input:
    backgroundColor: "{colors.background}"
    textColor: "#f2f6fa"
    rounded: "{rounded.md}"
    height: 40px
    padding: 0 12px
  panel:
    backgroundColor: "{colors.surface}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
  highlight-1:
    backgroundColor: "{colors.accent-1}"
  highlight-2:
    backgroundColor: "{colors.accent-2}"
  highlight-3:
    backgroundColor: "{colors.accent-3}"
  highlight-4:
    backgroundColor: "{colors.accent-4}"
  highlight-5:
    backgroundColor: "{colors.accent-5}"
---

# Astro

## Overview

Astro has a dark interface: white (#ffffff) text on cool near-black (#060913). Actions are white (#ffffff), so color comes from pictures and small accents. Headlines are set in Obviously, running text in System UI.

Measured with StyleGrab on https://astro.build/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#060913):** cool near-black, the page itself, about 63 % of the page.
- **Surface (#0d0f14):** cool near-black, panels and cards that sit on the page, about 29 % of the page.
- **Text (#ffffff):** white, headlines and running text. The site calls it `--tw-ring-offset-color`.
- **Muted (#bfc1c9):** cool light gray, secondary text, captions and labels.
- **Border (#1f232e):** cool near-black, hairlines between areas.
- **Primary (#ffffff):** white, the main button and other actions; text on it is #7545f6. The site calls it `--tw-ring-offset-color`.
- **Accent 1 (#4af2c8):** teal, an accent for highlights and illustrations.
- **Accent 2 (#ffd493):** peach, an accent for highlights and illustrations.
- **Accent 3 (#3178c6):** blue, an accent for highlights and illustrations.
- **Accent 4 (#54b9ff):** blue, an accent for highlights and illustrations.
- **Accent 5 (#acafff):** indigo, an accent for highlights and illustrations.

Largest gradient on the page: `linear-gradient(270deg, rgba(188, 82, 238, 0.1) 100%, rgba(50, 69, 255, 0.3) 100%)`.

## Typography

- **System UI** for headings, body text and navigation, weights 300, 400, 500 and 600. The visitor's own system font.
- **System monospace** for code, weights 300 and 400. The visitor's own system font.
- **Obviously** for headings, weights 300 and 700. Check its license before you use it.
- **Inter** for small parts of the page, weights 200 and 400. It is free on Google Fonts.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Obviously | 48px | 700 | 1.1 | 0 | 30px |
| Section headline | Obviously | 30px | 700 | 1.2 | 0 | 24px |
| Card headline | Obviously | 20px | 700 | 1.4 | 0 | 16px |
| Small headline | System UI | 16px | 600 | 1.5 | 0 | same |
| Running text | System UI | 16px | 300 | 1.5 | 0 | 14px |
| Small text | System UI | 14px | 400 | 1.81 | 0 | same |
| Navigation | System UI | 16px | 300 | 1.5 | 0 | same |
| Buttons | System UI | 16px | 400 | 1.5 | 0 | same |
| Code | System monospace | 13.6px | 400 | 1.65 | 0 | same |

## Layout

- Side margin 32px on large screens, 16px on phones.
- Sections have 32px of space above and below.
- Distances follow a 8px grid.
- Most used distances: 2px, 3px, 4px, 8px, 12px, 16px, 20px, 22px, 24px, 32px and 48px.
- The layout changes at 640px, 768px, 1024px, 1280px and 1536px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)`
- `0 5px 2px rgba(24, 24, 27, 0.03), 0 3px 2px rgba(24, 24, 27, 0.1), 0 1px 1px rgba(24, 24, 27, 0.17), 0 0 1px rgba(24, 24, 27, 0.2)`

## Shapes

- Buttons: fully rounded.
- Cards: 16px radius.
- Text fields: 8px radius.
- Radii on the page: 4px, 8px, 12px, 16px and full.

## Motion

Links and buttons change state in `300ms cubic-bezier(0, 0, 0.2, 1)`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #ffffff, text #7545f6, fully rounded, 42px high, 16px weight 400; the page shows it on a picture; on hover background #f4f8fb.
- **Second button:** background #11141b, text #bfc1c9, fully rounded, 42px high, border 1px solid #343740, 16px weight 400.
- **Card:** background #0c0f19, 16px radius, border 1px solid #242832, 24px padding.
- **Text field:** background #060913, 8px radius, 40px high, border 1px solid #23262d.
- **Navigation bar:** 80px high, background #080b13.

## Do's and Don'ts

- Do keep #ffffff for the main action on a screen.
- Do use the accents (#4af2c8, #ffd493, #3178c6, #54b9ff and #acafff) in small areas only.
- Do keep headlines heavy (weight 700).
- Do make buttons fully rounded.
