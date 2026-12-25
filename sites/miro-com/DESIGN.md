---
version: alpha
name: "Miro"
description: "Design system of miro.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#fbfaf7"
  surface: "#ffffff"
  inverse: "#191812"
  text: "#1c1c1e"
  muted: "#666666"
  border: "#c7cad5"
  primary: "#1c1c1e"
  on-primary: "#ffffff"
  link: "#0000ee"
  accent-1: "#db4f4f"
  accent-2: "#d7b029"
typography:
  display:
    fontFamily: Apris
    fontSize: 56px
    fontWeight: 400
    lineHeight: 1.1
  h2:
    fontFamily: Roobert
    fontSize: 36px
    fontWeight: 400
    lineHeight: 1.15
  h3:
    fontFamily: Roobert
    fontSize: 24px
    fontWeight: 400
    lineHeight: 1.19
  body:
    fontFamily: Roobert
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: system-ui
    fontSize: 12px
    fontWeight: 400
  nav:
    fontFamily: system-ui
    fontSize: 12px
    fontWeight: 400
  button:
    fontFamily: Noto Sans
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.43
  phone:
    display:
      fontFamily: Apris
      fontSize: 40px
      fontWeight: 400
      lineHeight: 1.1
rounded:
  sm: 8px
  md: 12px
  lg: 20px
  xl: 32px
  full: 9999px
spacing:
  2xs: 4px
  xs: 6px
  sm: 8px
  md: 10px
  lg: 16px
  xl: 20px
  2xl: 32px
  3xl: 40px
  gutter: 16px
motion:
  state-change:
    duration: 150ms
    timingFunction: cubic-bezier(0.4, 0, 0.2, 1)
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
    backgroundColor: "{colors.surface}"
    height: 72px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    height: 36px
    padding: 8px 12px
  button-secondary:
    backgroundColor: "#f9dd64"
    textColor: "{colors.text}"
    rounded: "{rounded.sm}"
    height: 30px
    padding: 0 12px
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.lg}"
    padding: 24px
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.sm}"
    height: 48px
    padding: 0 16px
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
---

# Miro

## Overview

Miro has a light interface: warm near-black (#1c1c1e) text on warm off-white (#fbfaf7). Actions are warm near-black (#1c1c1e), so color comes from pictures and small accents. Headlines are set in Apris, running text in Roobert.

Measured with StyleGrab on https://miro.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#fbfaf7):** warm off-white, the page itself, about 71 % of the page. The site calls it `--tw-color-surface-base`.
- **Surface (#ffffff):** white, panels and cards that sit on the page, about 9 % of the page. The site calls it `--card`.
- **Inverse (#191812):** warm near-black, sections that switch to the opposite tone, about 9 % of the page. The site calls it `--token-dSJYjHwew`.
- **Text (#1c1c1e):** warm near-black, headlines and running text. The site calls it `--tw-color-text-primary`.
- **Muted (#666666):** dark gray, secondary text, captions and labels.
- **Border (#c7cad5):** cool light gray, hairlines between areas. The site calls it `--token-3f1b767d-bea8-416a-a77b-2c7275d47bbd`.
- **Primary (#1c1c1e):** warm near-black, the main button and other actions; text on it is #ffffff. The site calls it `--tw-color-primary`.
- **Link (#0000ee):** vivid blue, links in running text.
- **Accent 1 (#db4f4f):** vivid red, an accent for highlights and illustrations.
- **Accent 2 (#d7b029):** yellow, an accent for highlights and illustrations.

Largest gradient on the page: `radial-gradient(circle, rgb(255, 255, 255) 1px, rgba(0, 0, 0, 0) 1px)`.

## Typography

- **System UI** for navigation, weight 400. The visitor's own system font.
- **Roobert** for headings and body text, weights 400 and 600. It is sold by Displaay. Without a license use DM Sans, which is free on Google Fonts and looks similar.
- **Noto Sans** for small parts of the page, weights 400, 600 and 700. It is free on Google Fonts.
- **Apris** for headings, weight 400. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Apris | 56px | 400 | 1.1 | 0 | 40px |
| Section headline | Roobert | 36px | 400 | 1.15 | 0 | same |
| Card headline | Roobert | 24px | 400 | 1.19 | 0 | same |
| Running text | Roobert | 16px | 400 | 1.5 | 0 | same |
| Small text | System UI | 12px | 400 | normal | 0 | same |
| Navigation | System UI | 12px | 400 | normal | 0 | same |
| Buttons | Noto Sans | 14px | 600 | 1.43 | 0 | same |

## Layout

- Side margin 16px on large screens, 24px on phones.
- Sections have 80px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 4px, 6px, 8px, 10px, 12px, 16px, 20px, 24px, 32px, 40px and 48px.
- The layout changes at 576px, 768px, 810px, 1024px, 1280px and 1366px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 1px 12px rgba(0, 0, 0, 0.05)`
- `0 1px 24px rgba(0, 0, 0, 0.02)`
- `0 1px 2px rgba(110, 79, 3, 0.05)`

## Shapes

- Buttons: 8px radius.
- Cards: 20px radius.
- Text fields: 8px radius.
- Radii on the page: 8px, 12px, 20px, 32px and full.

## Motion

Links and buttons change state in `150ms cubic-bezier(0.4, 0, 0.2, 1)`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #1c1c1e, text #ffffff, 8px radius, 36px high, 14px weight 600.
- **Second button:** background #f9dd64, text #1c1c1e, 8px radius, 30px high, 14px weight 600.
- **Card:** background #ffffff, 20px radius, 24px padding.
- **Text field:** background #ffffff, 8px radius, 48px high, border 1px solid #e9eaef; in focus 1px solid #101010.
- **Navigation bar:** 72px high, background #ffffff, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #1c1c1e for the main action on a screen.
- Do use the accents (#db4f4f and #d7b029) in small areas only.
- Don't set headlines in bold: the main headline has weight 400.
- Do round buttons by 8px, not more.
