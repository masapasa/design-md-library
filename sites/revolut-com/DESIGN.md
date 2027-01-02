---
version: alpha
name: "Revolut"
description: "Design system of revolut.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  inverse: "#1a1a1a"
  text: "#1f1f1f"
  muted: "#4c4c4c"
  border: "#e4e4e4"
  primary: "#1f1f1f"
  on-primary: "#ffffff"
  dark:
    background: "#000000"
    text: "#ffffff"
    muted: "#d9d9d9"
    border: "#040404"
    primary: "#ffffff"
    on-primary: "#000000"
typography:
  display:
    fontFamily: Aeonik
    fontSize: 87.6px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: -0.024em
  h2:
    fontFamily: Aeonik
    fontSize: 51.8px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: -0.012em
  h3:
    fontFamily: Aeonik
    fontSize: 24px
    fontWeight: 500
    lineHeight: 1.17
    letterSpacing: -0.01em
  h4:
    fontFamily: Aeonik
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.33
  body:
    fontFamily: Aeonik
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.33
  small:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0.015em
  nav:
    fontFamily: Aeonik
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.38
  button:
    fontFamily: Aeonik
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.38
  phone:
    display:
      fontFamily: Aeonik
      fontSize: 48px
      fontWeight: 500
      lineHeight: 1
    h2:
      fontFamily: Aeonik
      fontSize: 36px
      fontWeight: 500
      lineHeight: 1
    h3:
      fontFamily: Aeonik
      fontSize: 22px
      fontWeight: 500
      lineHeight: 1.17
rounded:
  sm: 20px
  md: 22.5px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 10px
  lg: 16px
  xl: 20px
  2xl: 56px
  3xl: 80px
  container: 1000px
motion:
  state-change:
    duration: 150ms
    timingFunction: ease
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
    height: 72px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 42px
    padding: 10px 24px
  button-secondary:
    backgroundColor: "{colors.inverse}"
    textColor: "{colors.background}"
    rounded: "{rounded.full}"
    height: 42px
    padding: 10px 24px
  card:
    backgroundColor: "#000000"
    rounded: "{rounded.sm}"
    padding: 24px
  inverse-section:
    backgroundColor: "{colors.inverse}"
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

# Revolut

## Overview

Revolut has a light interface: near-black (#1f1f1f) text on white (#ffffff). Actions are near-black (#1f1f1f), so color comes from pictures and small accents. Everything is set in Aeonik. There is a dark theme too in the style sheet, shown with a "dark" class.

Measured with StyleGrab on https://www.revolut.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 43 % of the page. The site calls it `--rui-color-white`.
- **Inverse (#1a1a1a):** near-black, sections that switch to the opposite tone, about 37 % of the page.
- **Text (#1f1f1f):** near-black, headlines and running text. The site calls it `--rui-color-foreground`.
- **Muted (#4c4c4c):** dark gray, secondary text, captions and labels.
- **Border (#e4e4e4):** very light gray, hairlines between areas.
- **Primary (#1f1f1f):** near-black, the main button and other actions; text on it is #ffffff. The site calls it `--rui-color-black`.

### Dark theme

- **Background (#000000):** black.
- **Text (#ffffff):** white.
- **Muted (#d9d9d9):** light gray.
- **Border (#040404):** near-black.
- **Primary (#ffffff):** white.

Largest gradient on the page: `linear-gradient(rgb(76, 138, 204), rgb(57, 145, 216))`.

## Typography

- **Inter** for small parts of the page, weights 400 and 600. It is free on Google Fonts.
- **Aeonik** for headings, body text and navigation, weight 500. It is sold by CoType Foundry. Without a license use Inter, which is free on Google Fonts and looks similar.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Aeonik | 87.6px | 500 | 1 | -0.024em | 48px |
| Section headline | Aeonik | 51.8px | 500 | 1 | -0.012em | 36px |
| Card headline | Aeonik | 24px | 500 | 1.17 | -0.01em | 22px |
| Small headline | Aeonik | 18px | 500 | 1.33 | 0 | same |
| Running text | Aeonik | 18px | 500 | 1.33 | 0 | same |
| Small text | Inter | 12px | 400 | 1.5 | 0.015em | same |
| Navigation | Aeonik | 16px | 500 | 1.38 | 0 | same |
| Buttons | Aeonik | 16px | 500 | 1.38 | 0 | same |

## Layout

- Content is at most 1000px wide and centered.
- Sections have 64px of space above and below.
- Distances follow a 8px grid.
- Most used distances: 4px, 8px, 10px, 12px, 16px, 18px, 20px, 24px, 56px, 64px and 80px.
- The layout changes at 600px, 840px, 1070px, 1200px, 1600px and 1920px.

## Elevation & Depth

The design is flat: no drop shadows. Areas are separated by hairlines in #e4e4e4.

## Shapes

- Buttons: fully rounded.
- Cards: 20px radius.
- Radii on the page: 20px, 22.5px and full.

## Motion

Links and buttons change state in `150ms ease`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #1f1f1f, text #ffffff, fully rounded, 42px high, 16px weight 500; the page shows it on a picture.
- **Second button:** background #1a1a1a, text #ffffff, fully rounded, 42px high, border 2px solid #ffffff, 16px weight 500; the page shows it on a picture.
- **Card:** background #000000, 20px radius, 24px padding.
- **Navigation bar:** 72px high, background #ffffff, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #1f1f1f for the main action on a screen.
- Don't add further colors: the page gets by with the ones above.
- Do keep headlines at weight 500, not bolder.
- Do tighten large headlines (-0.024em); leave running text at normal spacing.
- Don't add drop shadows.
- Do make buttons fully rounded.
