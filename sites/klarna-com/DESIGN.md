---
version: alpha
name: "Klarna"
description: "Design system of klarna.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#f3f3f5"
  text: "#282636"
  heading: "#0b051d"
  muted: "#504f5f"
  border: "#e2e2e7"
  primary: "#0b051d"
  on-primary: "#f9f8f5"
  accent-1: "#ffa8cd"
  accent-2: "#00b67a"
typography:
  display:
    fontFamily: Klarna Title
    fontSize: 84px
    fontWeight: 700
    lineHeight: 0.95
  h2:
    fontFamily: Klarna Title
    fontSize: 52px
    fontWeight: 700
    lineHeight: 1
  h3:
    fontFamily: Klarna Title
    fontSize: 44px
    fontWeight: 700
    lineHeight: 1.09
  body:
    fontFamily: Klarna Text
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: Klarna Text
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.43
  nav:
    fontFamily: Klarna Text
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.14
  button:
    fontFamily: Klarna Text
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.25
  phone:
    display:
      fontFamily: Klarna Title
      fontSize: 32px
      fontWeight: 700
      lineHeight: 0.95
    h2:
      fontFamily: Klarna Title
      fontSize: 32px
      fontWeight: 700
      lineHeight: 1
rounded:
  sm: 16px
  md: 48px
  full: 9999px
spacing:
  2xs: 4px
  xs: 7px
  sm: 11px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 40px
  3xl: 64px
  gutter: 64px
motion:
  state-change:
    duration: 200ms
    timingFunction: ease
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
  heading:
    textColor: "{colors.heading}"
    typography: "{typography.h2}"
  caption:
    textColor: "{colors.muted}"
    typography: "{typography.small}"
  navigation:
    backgroundColor: "{colors.background}"
    height: 72px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 42px
    padding: 11px 20px
  button-primary-hover:
    backgroundColor: "#2c2242"
  button-secondary:
    backgroundColor: "{colors.accent-1}"
    textColor: "{colors.heading}"
    rounded: "{rounded.full}"
    height: 52px
    padding: 15px 20px
  card:
    backgroundColor: "{colors.background}"
    rounded: "{rounded.md}"
    padding: 24px
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.heading}"
    rounded: "{rounded.full}"
    height: 40px
    padding: 0 16px
  panel:
    backgroundColor: "{colors.surface}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
  highlight-1:
    backgroundColor: "{colors.accent-1}"
  highlight-2:
    backgroundColor: "{colors.accent-2}"
---

# Klarna

## Overview

Klarna has a light interface: cool near-black (#282636) text on white (#ffffff), with deep violet (#0b051d) for actions. Headlines are set in Klarna Title, running text in Klarna Text.

Measured with StyleGrab on https://www.klarna.com/us/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 96 % of the page. The site calls it `--backgroundPage`.
- **Surface (#f3f3f5):** very light gray, panels and cards that sit on the page, about 3 % of the page. The site calls it `--colors-bg-subtle`.
- **Text (#282636):** cool near-black, headlines and running text. The site calls it `--colors-text-body`.
- **Heading (#0b051d):** deep violet, headlines. The site calls it `--textCta`.
- **Muted (#504f5f):** cool dark gray, secondary text, captions and labels. The site calls it `--colors-text-subtle`.
- **Border (#e2e2e7):** cool very light gray, hairlines between areas. The site calls it `--border`.
- **Primary (#0b051d):** deep violet, the main button and other actions; text on it is #f9f8f5. The site calls it `--brand`.
- **Accent 1 (#ffa8cd):** pink, an accent for highlights and illustrations. The site calls it `--colors-bg-brand`.
- **Accent 2 (#00b67a):** green, an accent for highlights and illustrations.

Largest gradient on the page: `linear-gradient(to right, rgb(255, 255, 255), rgba(0, 0, 0, 0))`.

## Typography

- **Klarna Text** for body text and navigation, weights 400, 500 and 700. Check its license before you use it.
- **Klarna Title** for headings, weight 700. Check its license before you use it.
- **System UI** for small parts of the page, weight 700. The visitor's own system font.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Klarna Title | 84px | 700 | 0.95 | 0 | 32px |
| Section headline | Klarna Title | 52px | 700 | 1 | 0 | 32px |
| Card headline | Klarna Title | 44px | 700 | 1.09 | 0 | same |
| Running text | Klarna Text | 16px | 400 | 1.5 | 0 | same |
| Small text | Klarna Text | 14px | 400 | 1.43 | 0 | same |
| Navigation | Klarna Text | 14px | 500 | 1.14 | 0 | same |
| Buttons | Klarna Text | 16px | 500 | 1.25 | 0 | same |

## Layout

- Side margin 64px on large screens, 16px on phones.
- Sections have 48px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 2px, 4px, 7px, 8px, 11px, 12px, 16px, 24px, 32px, 40px and 64px.
- The layout changes at 426px, 550px, 640px, 768px, 1024px and 1536px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 2px 4px rgba(0, 0, 0, 0.1)`

## Shapes

- Buttons: fully rounded.
- Cards: 48px radius.
- Text fields: fully rounded.
- Radii on the page: 16px, 48px and full.

## Motion

Links and buttons change state in `200ms ease`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #0b051d, text #f9f8f5, fully rounded, 42px high, 16px weight 500; on hover background #2c2242.
- **Second button:** background #ffa8cd, text #0b051d, fully rounded, 52px high, 16px weight 500; the page shows it on a picture.
- **Card:** background #ffffff, 48px radius, border 1px solid #e2e2e7, 24px padding.
- **Text field:** background #f3f3f5, fully rounded, 40px high, border 1px solid #e2e2e7.
- **Navigation bar:** 72px high, background #ffffff, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #0b051d for the main action on a screen.
- Do use the accents (#ffa8cd and #00b67a) in small areas only.
- Do keep headlines heavy (weight 700).
- Do make buttons fully rounded.
