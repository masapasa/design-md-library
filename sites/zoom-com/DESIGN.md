---
version: alpha
name: "Zoom"
description: "Design system of zoom.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  inverse: "#00053d"
  text: "#00031f"
  heading: "#00053d"
  muted: "#696b6e"
  border: "#e6f0ff"
  primary: "#0b5cff"
  on-primary: "#ffffff"
  accent-1: "#00053d"
  accent-2: "#9a67fb"
  accent-3: "#1a1e50"
typography:
  display:
    fontFamily: Newsreader
    fontSize: 54px
    fontWeight: 500
    lineHeight: 1.12
    letterSpacing: -0.01em
  h2:
    fontFamily: Newsreader
    fontSize: 46px
    fontWeight: 500
    lineHeight: 1.14
  h3:
    fontFamily: Newsreader
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: -0.02em
  body:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.35
  small:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.2
  nav:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.15
  button:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1
  phone:
    display:
      fontFamily: Newsreader
      fontSize: 32px
      fontWeight: 500
      lineHeight: 1.12
    h2:
      fontFamily: Newsreader
      fontSize: 28px
      fontWeight: 500
      lineHeight: 1.14
rounded:
  sm: 8px
  md: 10px
  lg: 12px
  xl: 16px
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
  gutter: 20px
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
    height: 78px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.lg}"
    height: 46px
    padding: 4px 20px
  button-secondary:
    backgroundColor: "{colors.inverse}"
    textColor: "{colors.background}"
    rounded: "{rounded.lg}"
    height: 46px
    padding: 4px 20px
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

# Zoom

## Overview

Zoom has a light interface: navy (#00031f) text on white (#ffffff), with vivid blue (#0b5cff) for actions. Headlines are set in Newsreader, running text in Inter.

Measured with StyleGrab on https://www.zoom.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 73 % of the page.
- **Inverse (#00053d):** navy, sections that switch to the opposite tone, about 20 % of the page.
- **Text (#00031f):** navy, headlines and running text.
- **Heading (#00053d):** navy, headlines.
- **Muted (#696b6e):** cool dark gray, secondary text, captions and labels.
- **Border (#e6f0ff):** cool very light gray, hairlines between areas.
- **Primary (#0b5cff):** vivid blue, the main button and other actions; text on it is #ffffff. The site calls it `--wm-blue`.
- **Accent 1 (#00053d):** navy, an accent for highlights and illustrations.
- **Accent 2 (#9a67fb):** vivid violet, an accent for highlights and illustrations.
- **Accent 3 (#1a1e50):** deep indigo, an accent for highlights and illustrations.

Largest gradient on the page: `linear-gradient(346deg, rgb(0, 5, 61) 40.29%, rgb(0, 1, 17) 101.94%), none`.

## Typography

- **Inter** for body text and navigation, weights 400, 500, 600 and 700. It is free on Google Fonts.
- **Newsreader** for headings, weights 400, 500 and 600. It is free on Google Fonts.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Newsreader | 54px | 500 | 1.12 | -0.01em | 32px |
| Section headline | Newsreader | 46px | 500 | 1.14 | 0 | 28px |
| Card headline | Newsreader | 20px | 500 | 1.15 | -0.02em | same |
| Running text | Inter | 14px | 400 | 1.35 | 0 | same |
| Small text | Inter | 12px | 400 | 1.2 | 0 | same |
| Navigation | Inter | 14px | 500 | 1.15 | 0 | same |
| Buttons | Inter | 14px | 600 | 1 | 0 | same |

## Layout

- Side margin 20px.
- Sections have 60px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 4px, 6px, 8px, 10px, 12px, 16px, 20px, 24px, 32px, 40px and 60px.
- The layout changes at 536px, 550px, 768px, 821px, 1024px and 1025px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 6px 80px rgba(0, 0, 0, 0.05), 0 1.34px 17.869px rgba(0, 0, 0, 0.03), 0 0.399px 5.32px rgba(0, 0, 0, 0.02)`
- `0 9px 80px rgba(0, 0, 0, 0.07), 0 2.01px 17.869px rgba(0, 0, 0, 0.04), 0 0.599px 5.32px rgba(0, 0, 0, 0.03)`
- `0 4px 8px rgba(19, 22, 25, 0.1), 0 2px 4px rgba(19, 22, 25, 0.1)`

## Shapes

- Buttons: 12px radius.
- Radii on the page: 8px, 10px, 12px, 16px and full.

## Components

- **Main button:** background #0b5cff, text #ffffff, 12px radius, 46px high, border 1px solid #0b5cff, 14px weight 600.
- **Second button:** background #00053d, text #ffffff, 12px radius, 46px high, border 1px solid #00053d, 16px weight 600; the page shows it on a picture.
- **Navigation bar:** 78px high, background #ffffff, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #0b5cff for the main action on a screen.
- Do use the accents (#00053d, #9a67fb and #1a1e50) in small areas only.
- Do keep headlines at weight 500, not bolder.
- Do round buttons by 12px, not more.
