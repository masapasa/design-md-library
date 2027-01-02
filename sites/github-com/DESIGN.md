---
version: alpha
name: "GitHub"
description: "Design system of github.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#f2f5f3"
  text: "#000000"
  muted: "#58635b"
  border: "#e4ebe6"
  primary: "#08872b"
  on-primary: "#ffffff"
  accent-1: "#0055d5"
typography:
  display:
    fontFamily: Mona Sans
    fontSize: 56px
    fontWeight: 440
    lineHeight: 1.1
  h2:
    fontFamily: Mona Sans
    fontSize: 40px
    fontWeight: 400
    lineHeight: 1.2
  h3:
    fontFamily: Mona Sans
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.3
  body:
    fontFamily: Mona Sans
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0.01em
  small:
    fontFamily: Mona Sans
    fontSize: 11.7px
    fontWeight: 400
    lineHeight: 1.3
  nav:
    fontFamily: Mona Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0.017em
  button:
    fontFamily: Mona Sans
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: 0.01em
  code:
    fontFamily: Mona Sans Mono
    fontSize: 11px
    fontWeight: 400
    lineHeight: 0.91
    letterSpacing: 0.019em
  phone:
    display:
      fontFamily: Mona Sans
      fontSize: 36px
      fontWeight: 440
      lineHeight: 1.1
    h2:
      fontFamily: Mona Sans
      fontSize: 28px
      fontWeight: 400
      lineHeight: 1.2
rounded:
  none: 0px
  sm: 4px
  md: 6px
  lg: 8px
  full: 9999px
spacing:
  2xs: 4px
  xs: 6px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 20px
  2xl: 32px
  3xl: 48px
  gutter: 16px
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
    height: 68px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    height: 43px
    padding: 6px 20px
  button-primary-hover:
    backgroundColor: "#077124"
  button-secondary:
    backgroundColor: "#f0f0f0"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    height: 53px
    padding: 6px 20px
  card:
    backgroundColor: "{colors.background}"
    rounded: "{rounded.none}"
    padding: 39px
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.lg}"
    height: 53px
    padding: 0 16px
  panel:
    backgroundColor: "{colors.surface}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
  highlight-1:
    backgroundColor: "{colors.accent-1}"
---

# GitHub

## Overview

GitHub has a light interface: black (#000000) text on white (#ffffff), with green (#08872b) for actions. Everything is set in Mona Sans.

Measured with StyleGrab on https://github.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 77 % of the page. The site calls it `--bgColor-white`.
- **Surface (#f2f5f3):** cool very light gray, panels and cards that sit on the page, about 19 % of the page. The site calls it `--brand-color-canvas-subtle`.
- **Text (#000000):** black, headlines and running text. The site calls it `--brand-color-text-default`.
- **Muted (#58635b):** cool dark gray, secondary text, captions and labels. The site calls it `--brand-color-text-muted`.
- **Border (#e4ebe6):** cool very light gray, hairlines between areas. The site calls it `--brand-color-border-muted`.
- **Primary (#08872b):** green, the main button and other actions; text on it is #ffffff. The site calls it `--brand-Token-bgColor-accent`.
- **Accent 1 (#0055d5):** vivid blue, an accent for highlights and illustrations. The site calls it `--base-color-scale-blue-6`.

## Typography

- **Mona Sans** for headings, body text and navigation, weights 400, 440, 460, 480 and 500. It is free on Google Fonts.
- **Mona Sans Mono** for code, weights 400, 480 and 500. It is free on Google Fonts.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Mona Sans | 56px | 440 | 1.1 | 0 | 36px |
| Section headline | Mona Sans | 40px | 400 | 1.2 | 0 | 28px |
| Card headline | Mona Sans | 20px | 400 | 1.3 | 0 | same |
| Running text | Mona Sans | 18px | 400 | 1.5 | 0.01em | same |
| Small text | Mona Sans | 11.7px | 400 | 1.3 | 0 | same |
| Navigation | Mona Sans | 14px | 400 | 1.5 | 0.017em | same |
| Buttons | Mona Sans | 16px | 500 | 1.5 | 0.01em | same |
| Code | Mona Sans Mono | 11px | 400 | 0.91 | 0.019em | same |

## Layout

- Side margin 16px on large screens, 24px on phones.
- Sections have 88px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 2px, 4px, 6px, 8px, 12px, 16px, 20px, 24px, 32px, 48px and 60px.
- The layout changes at 544px, 768px, 1012px, 1024px, 1280px and 1400px.

## Elevation & Depth

Shadows in use, strongest first:

- `inset 0 -1px 0 #e4ebe6`

## Shapes

- Buttons: 6px radius.
- Cards: square.
- Text fields: 8px radius.
- Radii on the page: 4px, 6px, 8px and full.

## Components

- **Main button:** background #08872b, text #ffffff, 6px radius, 43px high, 16px weight 500; on hover background #077124.
- **Second button:** background #f0f0f0, text #000000, 6px radius, 53px high, border 1px solid #d2d9d4, 16px weight 500.
- **Card:** background #ffffff, square, border 1px solid #e4ebe6, 39px padding.
- **Text field:** background #f2f5f3, 8px radius, 53px high, border 1px solid #d2d9d4.
- **Navigation bar:** 68px high, background #ffffff.

## Do's and Don'ts

- Do keep #08872b for the main action on a screen.
- Do use the accents (#0055d5) in small areas only.
- Don't set headlines in bold: the main headline has weight 440.
- Do round buttons by 6px, not more.
