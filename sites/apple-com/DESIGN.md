---
version: alpha
name: "Apple"
description: "Design system of apple.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#f5f5f7"
  surface: "#ffffff"
  text: "#000000"
  border: "#d6d6d6"
  primary: "#0071e3"
  on-primary: "#ffffff"
  accent-1: "#7424b5"
typography:
  display:
    fontFamily: SF Pro Display
    fontSize: 56px
    fontWeight: 600
    lineHeight: 1.07
    letterSpacing: -0.005em
  h2:
    fontFamily: SF Pro Display
    fontSize: 56px
    fontWeight: 600
    lineHeight: 1.07
    letterSpacing: -0.005em
  h3:
    fontFamily: SF Pro Display
    fontSize: 40px
    fontWeight: 600
    lineHeight: 1.1
  body:
    fontFamily: SF Pro Display
    fontSize: 21px
    fontWeight: 400
    lineHeight: 1.19
    letterSpacing: 0.011em
  small:
    fontFamily: SF Pro Text
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.33
    letterSpacing: -0.01em
  button:
    fontFamily: SF Pro Text
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.18
    letterSpacing: -0.022em
  phone:
    display:
      fontFamily: SF Pro Display
      fontSize: 32px
      fontWeight: 600
      lineHeight: 1.07
    h2:
      fontFamily: SF Pro Display
      fontSize: 32px
      fontWeight: 600
      lineHeight: 1.07
    body:
      fontFamily: SF Pro Display
      fontSize: 19px
      fontWeight: 400
      lineHeight: 1.19
rounded:
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 10px
  lg: 14px
  xl: 20px
  2xl: 56px
  gutter: 12px
motion:
  state-change:
    duration: 320ms
    timingFunction: cubic-bezier(0.4, 0, 0.6, 1)
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
  navigation:
    backgroundColor: "{colors.surface}"
    height: 44px
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 44px
    padding: 11px 21px
  button-primary-hover:
    backgroundColor: "#0076df"
  button-secondary:
    textColor: "#0066cc"
    rounded: "{rounded.full}"
    height: 44px
    padding: 11px 21px
  panel:
    backgroundColor: "{colors.surface}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
  highlight-1:
    backgroundColor: "{colors.accent-1}"
---

# Apple

## Overview

Apple has a light interface: black (#000000) text on off-white (#f5f5f7), with vivid blue (#0071e3) for actions. Everything is set in SF Pro Display.

Measured with StyleGrab on https://www.apple.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#f5f5f7):** off-white, the page itself, about 91 % of the page. The site calls it `--sk-fill-tertiary`.
- **Surface (#ffffff):** white, panels and cards that sit on the page, about 7 % of the page. The site calls it `--sk-fill`.
- **Text (#000000):** black, headlines and running text. The site calls it `--sk-glyph`.
- **Border (#d6d6d6):** light gray, hairlines between areas.
- **Primary (#0071e3):** vivid blue, the main button and other actions; text on it is #ffffff. The site calls it `--sk-fill-blue`.
- **Accent 1 (#7424b5):** vivid purple, an accent for highlights and illustrations.

Largest gradient on the page: `radial-gradient(100% 33% at 0% 100%, rgba(0, 0, 0, 0.5) 0%, rgba(255, 255, 255, 0))`.

## Typography

- **SF Pro Text** for headings, weights 400 and 600. It is installed on Apple devices; elsewhere Inter, free on Google Fonts, looks similar.
- **SF Pro Display** for headings and body text, weights 400, 600 and 700. It is installed on Apple devices; elsewhere Inter, free on Google Fonts, looks similar.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | SF Pro Display | 56px | 600 | 1.07 | -0.005em | 32px |
| Section headline | SF Pro Display | 56px | 600 | 1.07 | -0.005em | 32px |
| Card headline | SF Pro Display | 40px | 600 | 1.1 | 0 | same |
| Running text | SF Pro Display | 21px | 400 | 1.19 | 0.011em | 19px |
| Small text | SF Pro Text | 12px | 400 | 1.33 | -0.01em | same |
| Buttons | SF Pro Text | 17px | 400 | 1.18 | -0.022em | same |

## Layout

- Side margin 12px on large screens, 16px on phones.
- Sections have 56px of space above and below.
- Most used distances: 4px, 8px, 9px, 10px, 11px, 12px, 14px, 15px, 17px, 20px and 21px.
- The layout changes at 735px, 736px, 834px, 1069px, 1070px and 1441px.

## Elevation & Depth

Shadows in use, strongest first:

- `3px 5px 30px rgba(0, 0, 0, 0.22)`

## Shapes

- Buttons: fully rounded.
- Radii on the page: full.

## Motion

Links and buttons change state in `320ms cubic-bezier(0.4, 0, 0.6, 1)`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #0071e3, text #ffffff, fully rounded, 44px high, 17px weight 400; the page shows it on a picture; on hover background #0076df.
- **Second button:** no background, text #0066cc, fully rounded, 44px high, border 1px solid #0066cc, 17px weight 400; the page shows it on a picture.
- **Navigation bar:** 44px high, background #ffffff, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #0071e3 for the main action on a screen.
- Do use the accents (#7424b5) in small areas only.
- Do keep headlines at weight 600, not bolder.
- Do make buttons fully rounded.
