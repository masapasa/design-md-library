---
version: alpha
name: "Gusto"
description: "Design system of gusto.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#fdfdfb"
  surface: "#f7f5f2"
  inverse: "#03393d"
  text: "#1c1b1a"
  muted: "#6f6965"
  border: "#d1cecc"
  primary: "#0f6469"
  on-primary: "#ffffff"
  accent-1: "#84dbc5"
typography:
  display:
    fontFamily: Boogy Brut
    fontSize: 110px
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: -0.023em
  h2:
    fontFamily: Boogy Brut
    fontSize: 72px
    fontWeight: 500
    lineHeight: 1
  h3:
    fontFamily: Matter
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.2
  h4:
    fontFamily: Matter
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.15
  body:
    fontFamily: Matter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.4
  small:
    fontFamily: Matter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  nav:
    fontFamily: Matter
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.5
  button:
    fontFamily: Matter
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.5
  phone:
    display:
      fontFamily: Boogy Brut
      fontSize: 52px
      fontWeight: 500
      lineHeight: 1.05
    h2:
      fontFamily: Boogy Brut
      fontSize: 52px
      fontWeight: 500
      lineHeight: 1
rounded:
  sm: 8px
  md: 12px
  lg: 16px
  full: 9999px
spacing:
  2xs: 4px
  xs: 6px
  sm: 8px
  md: 12px
  lg: 15px
  xl: 20px
  2xl: 32px
  3xl: 40px
  gutter: 32px
  container: 1408px
motion:
  state-change:
    duration: 200ms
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
    backgroundColor: "#ffffff"
    height: 88px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    height: 56px
    padding: 15px 20px
  button-secondary:
    backgroundColor: "#ffffff"
    textColor: "{colors.inverse}"
    rounded: "{rounded.md}"
    height: 42px
    padding: 8px 16px
  card:
    backgroundColor: "#00535c"
    rounded: "{rounded.lg}"
    padding: 24px
  panel:
    backgroundColor: "{colors.surface}"
  inverse-section:
    backgroundColor: "{colors.inverse}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
  highlight-1:
    backgroundColor: "{colors.accent-1}"
---

# Gusto

## Overview

Gusto has a light interface: near-black (#1c1b1a) text on off-white (#fdfdfb), with muted cyan (#0f6469) for actions. Headlines are set in Boogy Brut, running text in Matter.

Measured with StyleGrab on https://gusto.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#fdfdfb):** off-white, the page itself, about 78 % of the page.
- **Surface (#f7f5f2):** warm off-white, panels and cards that sit on the page, about 1 % of the page.
- **Inverse (#03393d):** deep cyan, sections that switch to the opposite tone, about 14 % of the page.
- **Text (#1c1b1a):** near-black, headlines and running text. The site calls it `--gwb-color-neutral-primary-text-default`.
- **Muted (#6f6965):** warm dark gray, secondary text, captions and labels. The site calls it `--gwb-color-neutral-tertiary-text-default`.
- **Border (#d1cecc):** warm light gray, hairlines between areas. The site calls it `--gwb-data-viz-neutral-primary-color-border-default`.
- **Primary (#0f6469):** muted cyan, the main button and other actions; text on it is #ffffff.
- **Accent 1 (#84dbc5):** teal, an accent for highlights and illustrations. The site calls it `--gwb-color-brand-400`.

Largest gradient on the page: `linear-gradient(color(srgb 0 0 0 / 0) 0px, color(srgb 0 0 0 / 0) 25%, color(srgb 0.109804 0.105882 0.101961 / 0.6) 55%, color(srgb 0.109804 0.105882 0.101961 / 0.9) 100%)`.

## Typography

- **Matter** for headings, body text and navigation, weights 400, 500 and 600. It is sold by Displaay. Without a license use DM Sans, which is free on Google Fonts and looks similar.
- **Boogy Brut** for headings, weight 500. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Boogy Brut | 110px | 500 | 1.05 | -0.023em | 52px |
| Section headline | Boogy Brut | 72px | 500 | 1 | 0 | 52px |
| Card headline | Matter | 20px | 500 | 1.2 | 0 | same |
| Small headline | Matter | 16px | 600 | 1.15 | 0 | same |
| Running text | Matter | 16px | 400 | 1.4 | 0 | same |
| Small text | Matter | 14px | 400 | 1.5 | 0 | same |
| Navigation | Matter | 16px | 500 | 1.5 | 0 | same |
| Buttons | Matter | 16px | 500 | 1.5 | 0 | same |

## Layout

- Content is at most 1408px wide and centered.
- Side margin 32px on large screens, 12px on phones.
- Sections have 128px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 4px, 6px, 8px, 12px, 15px, 16px, 20px, 24px, 32px, 40px and 64px.
- The layout changes at 426px, 550px, 600px, 1024px, 1440px and 1920px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 2px 12px rgba(0, 0, 0, 0.08)`
- `0 -2px 16px rgba(28, 28, 28, 0.08), 0 12px 24px rgba(28, 28, 28, 0.12), 0 8px 16px rgba(28, 28, 28, 0.08)`

## Shapes

- Buttons: 12px radius.
- Cards: 16px radius.
- Radii on the page: 8px, 12px, 16px and full.

## Motion

Links and buttons change state in `200ms ease`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #0f6469, text #ffffff, 12px radius, 56px high, 16px weight 500.
- **Second button:** background #ffffff, text #03393d, 12px radius, 42px high, 16px weight 500; the page shows it on a picture; on the page's own background (#fdfdfb) it would not show, so turn it around there (background #03393d, text #fdfdfb).
- **Card:** background #00535c, 16px radius, 24px padding.
- **Navigation bar:** 88px high, background #ffffff, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #0f6469 for the main action on a screen.
- Do use the accents (#84dbc5) in small areas only.
- Do keep headlines at weight 500, not bolder.
- Do tighten large headlines (-0.023em); leave running text at normal spacing.
- Do round buttons by 12px, not more.
