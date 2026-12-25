---
version: alpha
name: "Fly.io"
description: "Design system of fly.io, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#faf8ff"
  inverse: "#191034"
  text: "#22183c"
  muted: "#564c73"
  border: "#e7e6f4"
  primary: "#f86d60"
  on-primary: "#ffffff"
  link: "#6d28d9"
  accent-1: "#5b21b6"
  accent-2: "#6ee7b7"
typography:
  display:
    fontFamily: Mackinac
    fontSize: 67.7px
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: -0.04em
  h2:
    fontFamily: Mackinac
    fontSize: 52px
    fontWeight: 500
    lineHeight: 1.38
    letterSpacing: -0.025em
  h3:
    fontFamily: Mackinac
    fontSize: 28px
    fontWeight: 500
    lineHeight: 1.33
    letterSpacing: -0.025em
  h4:
    fontFamily: Fricolage Grotesque
    fontSize: 19px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: -0.025em
  body:
    fontFamily: Fricolage Grotesque
    fontSize: 16px
    fontWeight: 325
    lineHeight: 1.5
  small:
    fontFamily: Fricolage Grotesque
    fontSize: 15px
    fontWeight: 325
    lineHeight: 1.5
  nav:
    fontFamily: Fricolage Grotesque
    fontSize: 14.5px
    fontWeight: 450
    lineHeight: 1.5
  button:
    fontFamily: Fricolage Grotesque
    fontSize: 15.5px
    fontWeight: 450
    lineHeight: 1.5
  code:
    fontFamily: ui-monospace
    fontSize: 16.6px
    fontWeight: 325
    lineHeight: 1.5
  phone:
    display:
      fontFamily: Mackinac
      fontSize: 35.4px
      fontWeight: 500
      lineHeight: 1.1
    h2:
      fontFamily: Mackinac
      fontSize: 34px
      fontWeight: 500
      lineHeight: 1.38
    h3:
      fontFamily: Mackinac
      fontSize: 24px
      fontWeight: 500
      lineHeight: 1.33
rounded:
  sm: 8px
  md: 14px
  lg: 24px
  xl: 28px
  full: 9999px
spacing:
  2xs: 4px
  xs: 6px
  sm: 8px
  md: 10px
  lg: 16px
  xl: 20px
  2xl: 32px
  3xl: 64px
motion:
  state-change:
    duration: 150ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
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
    height: 96px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 48px
    padding: 0 20px
  button-secondary:
    backgroundColor: "#7c3aed"
    textColor: "{colors.background}"
    rounded: "{rounded.full}"
    height: 48px
    padding: 0 20px
  card:
    backgroundColor: "{colors.background}"
    rounded: "{rounded.lg}"
    padding: 36px
  input:
    backgroundColor: "{colors.text}"
    textColor: "{colors.background}"
    rounded: "{rounded.sm}"
    height: 40px
    padding: 0 12px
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

# Fly.io

## Overview

Fly.io has a light interface: deep violet (#22183c) text on white (#ffffff), with vivid red (#f86d60) for actions. Headlines are set in Mackinac, running text in Fricolage Grotesque.

Measured with StyleGrab on https://fly.io/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 79 % of the page. The site calls it `--color-white`.
- **Surface (#faf8ff):** cool off-white, panels and cards that sit on the page, about 7 % of the page.
- **Inverse (#191034):** deep violet, sections that switch to the opposite tone, about 12 % of the page. The site calls it `--color-navy-950`.
- **Text (#22183c):** deep violet, headlines and running text. The site calls it `--color-fg`.
- **Muted (#564c73):** muted violet, secondary text, captions and labels. The site calls it `--color-fg-muted`.
- **Border (#e7e6f4):** cool very light gray, hairlines between areas. The site calls it `--color-line`.
- **Primary (#f86d60):** vivid red, the main button and other actions; text on it is #ffffff.
- **Link (#6d28d9):** vivid violet, links in running text. The site calls it `--color-accent-strong`.
- **Accent 1 (#5b21b6):** vivid violet, an accent for highlights and illustrations. The site calls it `--color-violet-800`.
- **Accent 2 (#6ee7b7):** green, an accent for highlights and illustrations. The site calls it `--color-emerald-300`.

Largest gradient on the page: `linear-gradient(rgb(249, 249, 253) 0%, rgb(255, 255, 255) 100%)`.

## Typography

- **Fricolage Grotesque** for body text and navigation, weights 325, 450, 500 and 575. Check its license before you use it.
- **Mackinac** for headings, weight 500. Check its license before you use it.
- **System monospace** for code, weight 325. The visitor's own system font.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Mackinac | 67.7px | 500 | 1.1 | -0.04em | 35.4px |
| Section headline | Mackinac | 52px | 500 | 1.38 | -0.025em | 34px |
| Card headline | Mackinac | 28px | 500 | 1.33 | -0.025em | 24px |
| Small headline | Fricolage Grotesque | 19px | 500 | 1.5 | -0.025em | same |
| Running text | Fricolage Grotesque | 16px | 325 | 1.5 | 0 | same |
| Small text | Fricolage Grotesque | 15px | 325 | 1.5 | 0 | same |
| Navigation | Fricolage Grotesque | 14.5px | 450 | 1.5 | 0 | same |
| Buttons | Fricolage Grotesque | 15.5px | 450 | 1.5 | 0 | same |
| Code | System monospace | 16.6px | 325 | 1.5 | 0 | same |

## Layout

- Sections have 96px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 4px, 6px, 8px, 10px, 12px, 16px, 20px, 24px, 32px, 36px and 64px.
- The layout changes at 640px, 768px, 1024px, 1200px, 1400px and 1728px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 0 0 1px rgba(38, 26, 64, 0.08), 0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)`
- `inset 0 0 0 1px rgba(36, 23, 91, 0.07), 0 2px 4px rgba(36, 23, 91, 0.02), 0 14px 32px -18px rgba(36, 23, 91, 0.14)`
- `0 12px 32px -18px rgba(36, 23, 91, 0.1)`

## Shapes

- Buttons: fully rounded.
- Cards: 24px radius.
- Text fields: 8px radius.
- Radii on the page: 8px, 14px, 24px, 28px and full.

## Motion

Links and buttons change state in `150ms cubic-bezier(0.23, 1, 0.32, 1)`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #f86d60, text #ffffff, fully rounded, 48px high, 15.5px weight 450; the page shows it on a picture.
- **Second button:** background `linear-gradient(to right bottom, rgb(160, 43, 228), rgba(0, 0, 0, 0), rgb(79, 70, 229)), #7c3aed`, text #ffffff, fully rounded, 48px high, 15.5px weight 450.
- **Card:** background #ffffff, 24px radius, border 1px solid #eeedf0, shadow `0 0 0 1px rgba(38, 26, 64, 0.08), 0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)`, 36px padding.
- **Text field:** background #22183c, 8px radius, 40px high, border 1px solid #42385f; in focus 1px solid #a78bfa.
- **Navigation bar:** 96px high, background #ffffff.

## Do's and Don'ts

- Do keep #f86d60 for the main action on a screen.
- Do use the accents (#5b21b6 and #6ee7b7) in small areas only.
- Do keep headlines at weight 500, not bolder.
- Do tighten large headlines (-0.04em); leave running text at normal spacing.
- Do make buttons fully rounded.
- Don't copy this one: main button (#ffffff on #f86d60) has a contrast of 2.86 : 1, below the 4.5 : 1 that WCAG AA asks for small text; with #cf483e as the background it would pass.
