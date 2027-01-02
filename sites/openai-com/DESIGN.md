---
version: alpha
name: "OpenAI"
description: "Design system of openai.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  text: "#000000"
  muted: "#666666"
  border: "#e0e0e0"
  primary: "#000000"
  on-primary: "#ffffff"
  dark:
    background: "#000000"
    text: "#ffffff"
    muted: "#999999"
    border: "#333333"
    primary: "#ffffff"
    on-primary: "#000000"
typography:
  display:
    fontFamily: OpenAI Sans
    fontSize: 48px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.02em
  h2:
    fontFamily: OpenAI Sans
    fontSize: 48px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.02em
  h3:
    fontFamily: OpenAI Sans
    fontSize: 24px
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: -0.02em
  body:
    fontFamily: OpenAI Sans
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: -0.018em
  small:
    fontFamily: OpenAI Sans
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.4
  nav:
    fontFamily: OpenAI Sans
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.51
  button:
    fontFamily: OpenAI Sans
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1
  phone:
    display:
      fontFamily: OpenAI Sans
      fontSize: 32.2px
      fontWeight: 500
      lineHeight: 1.2
    h2:
      fontFamily: OpenAI Sans
      fontSize: 32.2px
      fontWeight: 500
      lineHeight: 1.2
rounded:
  md: 8px
  full: 9999px
spacing:
  2xs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 20px
  xl: 32px
  2xl: 40px
  3xl: 64px
  gutter: 32px
  container: 1376px
motion:
  state-change:
    duration: 250ms
    timingFunction: cubic-bezier(0, 0, 1, 1)
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
  caption:
    textColor: "{colors.muted}"
    typography: "{typography.small}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 36px
    padding: 0 20px
  button-secondary:
    textColor: "{colors.muted}"
    rounded: "{rounded.full}"
    height: 40px
    padding: 0 12px
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
  page-dark:
    backgroundColor: "{colors.dark.background}"
    textColor: "{colors.dark.text}"
  panel-dark:
    textColor: "{colors.dark.muted}"
  button-primary-dark:
    backgroundColor: "{colors.dark.primary}"
    textColor: "{colors.dark.on-primary}"
  divider-dark:
    backgroundColor: "{colors.dark.border}"
---

# OpenAI

## Overview

OpenAI has a light interface: black (#000000) text on white (#ffffff). Actions are black (#000000), so color comes from pictures and small accents. Everything is set in OpenAI Sans. There is a dark theme too, which follows the visitor's system setting.

Measured with StyleGrab on https://openai.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 100 % of the page. The site calls it `--color-white`.
- **Text (#000000):** black, headlines and running text. The site calls it `--color-syntax-copy`.
- **Muted (#666666):** dark gray, secondary text, captions and labels. The site calls it `--color-primary-solid-60`.
- **Border (#e0e0e0):** very light gray, hairlines between areas. The site calls it `--color-primary-solid-12`.
- **Primary (#000000):** black, the main button and other actions; text on it is #ffffff. The site calls it `--color-primary-100`.

### Dark theme

- **Background (#000000):** black.
- **Text (#ffffff):** white.
- **Muted (#999999):** gray.
- **Border (#333333):** near-black.
- **Primary (#ffffff):** white.

## Typography

- **OpenAI Sans** for headings, body text and navigation, weights 400 and 500. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | OpenAI Sans | 48px | 500 | 1.2 | -0.02em | 32.2px |
| Section headline | OpenAI Sans | 48px | 500 | 1.2 | -0.02em | 32.2px |
| Card headline | OpenAI Sans | 24px | 500 | 1.1 | -0.02em | same |
| Running text | OpenAI Sans | 20px | 500 | 1.1 | -0.018em | same |
| Small text | OpenAI Sans | 14px | 500 | 1.4 | 0 | same |
| Navigation | OpenAI Sans | 13px | 500 | 1.51 | 0 | same |
| Buttons | OpenAI Sans | 14px | 500 | 1 | 0 | same |

## Layout

- Content is at most 1376px wide and centered.
- Side margin 32px on large screens, 24px on phones.
- Sections have 112px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 4px, 8px, 12px, 16px, 20px, 24px, 32px, 40px, 64px and 120px.
- The layout changes at 375px, 601px, 768px, 1020px, 1024px and 1280px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 4px 6px rgba(0, 0, 0, 0.02), 0 0 2px rgba(0, 0, 0, 0.05)`
- `0 3px 6px rgba(0, 0, 0, 0.04), 0 4px 80px 8px rgba(0, 0, 0, 0.04), 0 0 1px rgba(0, 0, 0, 0.62)`

## Shapes

- Buttons: fully rounded.
- Radii on the page: 8px and full.

## Motion

Links and buttons change state in `250ms cubic-bezier(0, 0, 1, 1)`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #000000, text #ffffff, fully rounded, 36px high, 14px weight 500.
- **Second button:** no background, text #666666, fully rounded, 40px high, border 1px solid #e0e0e0, 14px weight 500.

## Do's and Don'ts

- Do keep #000000 for the main action on a screen.
- Don't add further colors: the page gets by with the ones above.
- Do keep headlines at weight 500, not bolder.
- Do tighten large headlines (-0.02em); leave running text at normal spacing.
- Do make buttons fully rounded.
