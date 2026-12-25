---
version: alpha
name: "Ghost"
description: "Design system of ghost.org, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#e2e8f0"
  inverse: "#0f172a"
  text: "#000000"
  heading: "#112220"
  muted: "#334155"
  primary: "#15171a"
  on-primary: "#ffffff"
  accent-1: "#f8b1e2"
  accent-2: "#d1ff19"
typography:
  display:
    fontFamily: Inter
    fontSize: 96px
    fontWeight: 700
    lineHeight: 1
    letterSpacing: -0.025em
  h2:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: 400
    lineHeight: 1.5
  nav:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: 500
    lineHeight: 1.5
  button:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  phone:
    display:
      fontFamily: Inter
      fontSize: 25.4px
      fontWeight: 700
      lineHeight: 1
rounded:
  sm: 6px
  md: 16px
  full: 9999px
spacing:
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 36px
  2xl: 48px
  3xl: 72px
  gutter: 24px
motion:
  state-change:
    duration: 300ms
    timingFunction: cubic-bezier(0.4, 0, 0.2, 1)
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
  heading:
    textColor: "{colors.heading}"
    typography: "{typography.h2}"
  caption:
    textColor: "{colors.muted}"
  navigation:
    backgroundColor: "{colors.background}"
    height: 94px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    height: 39px
    padding: 8px 16px
  button-secondary:
    backgroundColor: "#fec137"
    textColor: "{colors.text}"
    rounded: "{rounded.full}"
    height: 39px
    padding: 8px 3px
  panel:
    backgroundColor: "{colors.surface}"
  inverse-section:
    backgroundColor: "{colors.inverse}"
  highlight-1:
    backgroundColor: "{colors.accent-1}"
  highlight-2:
    backgroundColor: "{colors.accent-2}"
---

# Ghost

## Overview

Ghost has a light interface: black (#000000) text on white (#ffffff). Actions are cool near-black (#15171a), so color comes from pictures and small accents. Everything is set in Inter.

Measured with StyleGrab on https://ghost.org/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 51 % of the page. The site calls it `--tw-ring-offset-color`.
- **Surface (#e2e8f0):** cool very light gray, panels and cards that sit on the page, about 23 % of the page.
- **Inverse (#0f172a):** navy, sections that switch to the opposite tone, about 15 % of the page.
- **Text (#000000):** black, headlines and running text.
- **Heading (#112220):** cool near-black, headlines.
- **Muted (#334155):** deep blue, secondary text, captions and labels.
- **Primary (#15171a):** cool near-black, the main button and other actions; text on it is #ffffff. The site calls it `--color-base`.
- **Accent 1 (#f8b1e2):** magenta, an accent for highlights and illustrations.
- **Accent 2 (#d1ff19):** vivid lime green, an accent for highlights and illustrations. The site calls it `--color-lime`.

## Typography

- **Inter** for headings and navigation, weights 400, 500, 600 and 700. It is free on Google Fonts.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Inter | 96px | 700 | 1 | -0.025em | 25.4px |
| Section headline | Inter | 24px | 400 | 1.5 | 0 | same |
| Navigation | Inter | 15px | 500 | 1.5 | 0 | same |
| Buttons | Inter | 14px | 400 | 1.5 | 0 | same |

## Layout

- Side margin 24px on large screens, 16px on phones.
- Sections have 72px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 8px, 12px, 16px, 24px, 28px, 36px, 40px, 48px, 54px, 72px and 80px.
- The layout changes at 400px, 640px, 768px, 1024px, 1280px and 1400px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 0 1px rgba(0, 0, 0, 0.1), 0 2px 6px rgba(0, 0, 0, 0.03)`

## Shapes

- Buttons: 6px radius.
- Radii on the page: 6px, 16px and full.

## Motion

Links and buttons change state in `300ms cubic-bezier(0.4, 0, 0.2, 1)`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #15171a, text #ffffff, 6px radius, 39px high, 14px weight 400.
- **Second button:** background #fec137, text #000000, fully rounded, 39px high, 14px weight 600.
- **Navigation bar:** 94px high, background #ffffff.

## Do's and Don'ts

- Do keep #15171a for the main action on a screen.
- Do use the accents (#f8b1e2 and #d1ff19) in small areas only.
- Do keep headlines heavy (weight 700).
- Do tighten large headlines (-0.025em); leave running text at normal spacing.
- Do round buttons by 6px, not more.
