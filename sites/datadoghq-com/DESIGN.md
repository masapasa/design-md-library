---
version: alpha
name: "Datadog"
description: "Design system of datadoghq.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#f6f5f4"
  inverse: "#110617"
  text: "#000000"
  muted: "#616161"
  border: "#e0e0e0"
  primary: "#000000"
  on-primary: "#ffffff"
  accent-1: "#0e0029"
  accent-2: "#00204f"
  accent-3: "#b37bff"
  accent-4: "#c3b5ff"
  accent-5: "#5cb6ff"
typography:
  display:
    fontFamily: National
    fontSize: 80px
    fontWeight: 700
    lineHeight: 0.9
    letterSpacing: -0.02em
  h2:
    fontFamily: National
    fontSize: 60px
    fontWeight: 700
    lineHeight: 0.93
    letterSpacing: -0.02em
  h3:
    fontFamily: National
    fontSize: 28px
    fontWeight: 700
    lineHeight: 1
    letterSpacing: -0.01em
  body:
    fontFamily: National
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.4
  small:
    fontFamily: National
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.29
  nav:
    fontFamily: National
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.5
  button:
    fontFamily: National
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: 0.02em
  phone:
    display:
      fontFamily: National
      fontSize: 54px
      fontWeight: 700
      lineHeight: 0.9
    h2:
      fontFamily: National
      fontSize: 36px
      fontWeight: 700
      lineHeight: 0.93
    h3:
      fontFamily: National
      fontSize: 24px
      fontWeight: 700
      lineHeight: 1
    body:
      fontFamily: National
      fontSize: 16px
      fontWeight: 400
      lineHeight: 1.4
rounded:
  none: 0px
  md: 4px
  full: 9999px
spacing:
  2xs: 4px
  xs: 6px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 20px
  2xl: 28px
  3xl: 36px
  gutter: 80px
motion:
  state-change:
    duration: 240ms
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
    backgroundColor: "{colors.background}"
    height: 130px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 40px
    padding: 0 20px
  button-secondary:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    rounded: "{rounded.full}"
    height: 40px
    padding: 0 20px
  card:
    backgroundColor: "#fafafa"
    rounded: "{rounded.none}"
    padding: 28px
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
  highlight-4:
    backgroundColor: "{colors.accent-4}"
  highlight-5:
    backgroundColor: "{colors.accent-5}"
---

# Datadog

## Overview

Datadog has a light interface: black (#000000) text on white (#ffffff). Actions are black (#000000), so color comes from pictures and small accents. Everything is set in National.

Measured with StyleGrab on https://www.datadoghq.com/home/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 28 % of the page. The site calls it `--color-white`.
- **Surface (#f6f5f4):** off-white, panels and cards that sit on the page, about 12 % of the page.
- **Inverse (#110617):** deep magenta, sections that switch to the opposite tone, about 25 % of the page.
- **Text (#000000):** black, headlines and running text. The site calls it `--color-black`.
- **Muted (#616161):** dark gray, secondary text, captions and labels. The site calls it `--color-grey-600`.
- **Border (#e0e0e0):** very light gray, hairlines between areas. The site calls it `--grey-900-dark`.
- **Primary (#000000):** black, the main button and other actions; text on it is #ffffff. The site calls it `--color-black`.
- **Accent 1 (#0e0029):** deep violet, an accent for highlights and illustrations.
- **Accent 2 (#00204f):** navy, an accent for highlights and illustrations.
- **Accent 3 (#b37bff):** vivid purple, an accent for highlights and illustrations. The site calls it `--color-purple-400`.
- **Accent 4 (#c3b5ff):** violet, an accent for highlights and illustrations.
- **Accent 5 (#5cb6ff):** blue, an accent for highlights and illustrations.

Largest gradient on the page: `radial-gradient(104.45% 100% at 50.36% 0%, rgba(14, 0, 41, 0), rgba(14, 0, 41, 0.75)), linear-gradient(rgba(48, 48, 92, 0.9) 1px, rgba(0, 0, 0, 0) 1px), linear-gradient(90deg, rgba(48, 48, 92, 0.9) 1px, rgba(0, 0, 0, 0) 1px), linear-gradient(rgba(48, 48, 92, 0.6) 0.5px, rgba(0, 0, 0, 0) 0.5px), linear-gradient(90deg, rgba(48, 48, 92, 0.6) 0.5px, rgb(14, 0, 41) 0.5px)`.

## Typography

- **National** for body text, headings and navigation, weights 400, 600 and 700. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | National | 80px | 700 | 0.9 | -0.02em | 54px |
| Section headline | National | 60px | 700 | 0.93 | -0.02em | 36px |
| Card headline | National | 28px | 700 | 1 | -0.01em | 24px |
| Running text | National | 20px | 400 | 1.4 | 0 | 16px |
| Small text | National | 14px | 400 | 1.29 | 0 | same |
| Navigation | National | 18px | 600 | 1.5 | 0 | same |
| Buttons | National | 16px | 700 | 1.5 | 0.02em | same |

## Layout

- Side margin 80px on large screens, 20px on phones.
- Sections have 80px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 4px, 6px, 8px, 9px, 12px, 16px, 20px, 28px, 36px, 48px and 80px.
- The layout changes at 376px, 768px, 992px, 1024px, 1200px and 1512px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 0 8px 8px rgba(0, 0, 0, 0.07)`

## Shapes

- Buttons: fully rounded.
- Cards: square.
- Radii on the page: 4px and full.

## Motion

Links and buttons change state in `240ms cubic-bezier(0, 0, 0.2, 1)`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #000000, text #ffffff, fully rounded, 40px high, 16px weight 700, capital letters.
- **Second button:** background #ffffff, text #000000, fully rounded, 40px high, 16px weight 700, capital letters; on the page's own background (#ffffff) it would not show, so turn it around there (background #000000, text #ffffff).
- **Card:** background #fafafa, square, border 1px solid #e0e0e0, 28px padding.
- **Navigation bar:** 130px high, background #ffffff, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #000000 for the main action on a screen.
- Do use the accents (#0e0029, #00204f, #b37bff, #c3b5ff and #5cb6ff) in small areas only.
- Do keep headlines heavy (weight 700).
- Do tighten large headlines (-0.02em); leave running text at normal spacing.
- Do make buttons fully rounded.
