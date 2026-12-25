---
version: alpha
name: "Headspace"
description: "Design system of headspace.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#f9f4f2"
  inverse: "#0061ef"
  text: "#2d2c2b"
  muted: "#44423f"
  border: "#e2ded9"
  primary: "#2d2c2b"
  on-primary: "#ffffff"
  accent-1: "#ffce00"
  accent-2: "#0061ef"
  accent-3: "#ffa1cc"
typography:
  display:
    fontFamily: Apercu
    fontSize: 52px
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: -0.03em
  h2:
    fontFamily: Apercu
    fontSize: 52px
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: -0.03em
  h3:
    fontFamily: Apercu
    fontSize: 40px
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: -0.03em
  h4:
    fontFamily: Apercu
    fontSize: 24px
    fontWeight: 700
    lineHeight: 1.33
    letterSpacing: -0.025em
  body:
    fontFamily: Apercu
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: -0.01em
  small:
    fontFamily: Apercu
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: -0.01em
  nav:
    fontFamily: Apercu
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.15
  button:
    fontFamily: Apercu
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.1
  phone:
    display:
      fontFamily: Apercu
      fontSize: 36px
      fontWeight: 700
      lineHeight: 1.1
    h2:
      fontFamily: Apercu
      fontSize: 36px
      fontWeight: 700
      lineHeight: 1.1
    h3:
      fontFamily: Apercu
      fontSize: 32px
      fontWeight: 700
      lineHeight: 1.15
    body:
      fontFamily: Apercu
      fontSize: 16px
      fontWeight: 400
      lineHeight: 1.5
rounded:
  sm: 8px
  md: 16px
  lg: 24px
  full: 9999px
spacing:
  2xs: 4px
  xs: 6px
  sm: 8px
  md: 14px
  lg: 20px
  xl: 32px
  2xl: 48px
  3xl: 64px
  gutter: 48px
  container: 1344px
motion:
  state-change:
    duration: 150ms
    timingFunction: cubic-bezier(0.32, 0.94, 0.6, 1)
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
    height: 80px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 48px
    padding: 14px 20px
  button-primary-hover:
    backgroundColor: "#141313"
  button-secondary:
    backgroundColor: "{colors.inverse}"
    textColor: "{colors.background}"
    rounded: "{rounded.full}"
    height: 48px
    padding: 14px 24px
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: 48px
  input:
    backgroundColor: "{colors.background}"
    textColor: "#000000"
    rounded: "{rounded.sm}"
    height: 58px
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
  highlight-3:
    backgroundColor: "{colors.accent-3}"
---

# Headspace

## Overview

Headspace has a light interface: near-black (#2d2c2b) text on white (#ffffff). Actions are near-black (#2d2c2b), so color comes from pictures and small accents. Everything is set in Apercu.

Measured with StyleGrab on https://www.headspace.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 59 % of the page.
- **Surface (#f9f4f2):** warm off-white, panels and cards that sit on the page, about 13 % of the page.
- **Inverse (#0061ef):** vivid blue, sections that switch to the opposite tone, about 9 % of the page.
- **Text (#2d2c2b):** near-black, headlines and running text.
- **Muted (#44423f):** warm dark gray, secondary text, captions and labels.
- **Border (#e2ded9):** warm very light gray, hairlines between areas.
- **Primary (#2d2c2b):** near-black, the main button and other actions; text on it is #ffffff.
- **Accent 1 (#ffce00):** vivid yellow, an accent for highlights and illustrations.
- **Accent 2 (#0061ef):** vivid blue, an accent for highlights and illustrations.
- **Accent 3 (#ffa1cc):** pink, an accent for highlights and illustrations.

## Typography

- **Apercu** for headings, body text and navigation, weights 400, 500 and 700. It is sold by Colophon Foundry. Without a license use DM Sans, which is free on Google Fonts and looks similar.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Apercu | 52px | 700 | 1.1 | -0.03em | 36px |
| Section headline | Apercu | 52px | 700 | 1.1 | -0.03em | 36px |
| Card headline | Apercu | 40px | 700 | 1.15 | -0.03em | 32px |
| Small headline | Apercu | 24px | 700 | 1.33 | -0.025em | same |
| Running text | Apercu | 20px | 400 | 1.5 | -0.01em | 16px |
| Small text | Apercu | 12px | 500 | 1.15 | -0.01em | same |
| Navigation | Apercu | 16px | 400 | 1.15 | 0 | same |
| Buttons | Apercu | 16px | 700 | 1.1 | 0 | same |

## Layout

- Content is at most 1344px wide and centered.
- Side margin 48px on large screens, 24px on phones.
- Sections have 64px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 4px, 6px, 8px, 14px, 16px, 20px, 24px, 32px, 48px, 56px and 64px.
- The layout changes at 426px, 550px, 768px, 890px, 1024px and 1440px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 3.23px 6.45px rgba(20, 19, 19, 0.2)`
- `0 2px 0 rgba(65, 61, 69, 0.2)`

## Shapes

- Buttons: fully rounded.
- Cards: 16px radius.
- Text fields: 8px radius.
- Radii on the page: 8px, 16px, 24px and full.

## Motion

Links and buttons change state in `150ms cubic-bezier(0.32, 0.94, 0.6, 1)`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #2d2c2b, text #ffffff, fully rounded, 48px high, 16px weight 700; on hover background #141313.
- **Second button:** background #0061ef, text #ffffff, fully rounded, 48px high, 14px weight 700.
- **Card:** background #f9f4f2, 16px radius, 48px padding.
- **Text field:** background #ffffff, 8px radius, 58px high, border 1px solid #d2d5de; in focus 1px solid #101010.
- **Navigation bar:** 80px high, background #ffffff.

## Do's and Don'ts

- Do keep #2d2c2b for the main action on a screen.
- Do use the accents (#ffce00, #0061ef and #ffa1cc) in small areas only.
- Do keep headlines heavy (weight 700).
- Do tighten large headlines (-0.03em); leave running text at normal spacing.
- Do make buttons fully rounded.
