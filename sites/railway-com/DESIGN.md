---
version: alpha
name: "Railway"
description: "Design system of railway.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#13111c"
  surface: "#181622"
  text: "#f7f7f8"
  heading: "#c4c4ca"
  muted: "#a1a0ab"
  border: "#33323e"
  primary: "#f7f7f8"
  on-primary: "#13111c"
  link: "#a667e4"
  accent-1: "#6b42c2"
typography:
  display:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: 450
    lineHeight: 1.17
    letterSpacing: -0.02em
  h2:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: -0.04em
  h3:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.5
  h4:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.54
  body:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.54
  small:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: 400
    lineHeight: 1.45
  nav:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.43
  button:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.5
  phone:
    display:
      fontFamily: Inter
      fontSize: 32px
      fontWeight: 450
      lineHeight: 1.17
rounded:
  sm: 6px
  md: 8px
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
  gutter: 16px
motion:
  state-change:
    duration: 150ms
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
  link:
    textColor: "{colors.link}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 50px
    padding: 12px 20px
  button-primary-hover:
    backgroundColor: "#e0e0e2"
  button-secondary:
    backgroundColor: "#0a132c"
    textColor: "{colors.text}"
    rounded: "{rounded.full}"
    height: 50px
    padding: 12px 20px
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.lg}"
    padding: 24px
  panel:
    backgroundColor: "{colors.surface}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
  highlight-1:
    backgroundColor: "{colors.accent-1}"
---

# Railway

## Overview

Railway has a dark interface: off-white (#f7f7f8) text on cool near-black (#13111c). Actions are off-white (#f7f7f8), so color comes from pictures and small accents. Everything is set in Inter.

Measured with StyleGrab on https://railway.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#13111c):** cool near-black, the page itself, about 78 % of the page. The site calls it `--background`.
- **Surface (#181622):** cool near-black, panels and cards that sit on the page, about 9 % of the page. The site calls it `--secondaryBg`.
- **Text (#f7f7f8):** off-white, headlines and running text. The site calls it `--p-ink`.
- **Heading (#c4c4ca):** cool light gray, headlines. The site calls it `--gray-700`.
- **Muted (#a1a0ab):** cool gray, secondary text, captions and labels. The site calls it `--gray-600`.
- **Border (#33323e):** cool near-black, hairlines between areas. The site calls it `--p-rule`.
- **Primary (#f7f7f8):** off-white, the main button and other actions; text on it is #13111c. The site calls it `--p-ink`.
- **Link (#a667e4):** vivid purple, links in running text. The site calls it `--p-accent`.
- **Accent 1 (#6b42c2):** vivid violet, an accent for highlights and illustrations. The site calls it `--p-violet300`.

Largest gradient on the page: `radial-gradient(rgb(108, 107, 123) 0.75px, rgba(0, 0, 0, 0) 0.95px)`.

## Typography

- **Inter** for headings, body text and navigation, weights 400, 450 and 500. It is free on Google Fonts.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Inter | 48px | 450 | 1.17 | -0.02em | 32px |
| Section headline | Inter | 24px | 400 | 1.4 | -0.04em | same |
| Card headline | Inter | 16px | 600 | 1.5 | 0 | same |
| Small headline | Inter | 13px | 500 | 1.54 | 0 | same |
| Running text | Inter | 13px | 400 | 1.54 | 0 | same |
| Small text | Inter | 11px | 400 | 1.45 | 0 | same |
| Navigation | Inter | 14px | 500 | 1.43 | 0 | same |
| Buttons | Inter | 16px | 500 | 1.5 | 0 | same |

## Layout

- Side margin 16px.
- Sections have 64px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 2px, 4px, 6px, 8px, 10px, 12px, 16px, 20px, 24px, 32px and 40px.
- The layout changes at 640px, 768px, 960px, 1024px, 1280px and 1536px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 0 0 1px rgba(244, 244, 244, 0.09), 0 1px 2px rgba(0, 0, 0, 0.04), 0 4px 12px -6px rgba(0, 0, 0, 0.08)`
- `0 8px 24px -8px rgba(0, 0, 0, 0.12)`
- `0 1px 2px rgba(0, 0, 0, 0.05)`

## Shapes

- Buttons: fully rounded.
- Cards: 12px radius.
- Radii on the page: 6px, 8px, 12px, 16px and full.

## Motion

Links and buttons change state in `150ms ease`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #f7f7f8, text #13111c, fully rounded, 50px high, 16px weight 500; on hover background #e0e0e2.
- **Second button:** background #0a132c, text #f7f7f8, fully rounded, 50px high, border 1px solid #f7f7f8, 16px weight 500.
- **Card:** background #181622, 12px radius, border 1px solid #33323e, 24px padding.

## Do's and Don'ts

- Do keep #f7f7f8 for the main action on a screen.
- Do use the accents (#6b42c2) in small areas only.
- Don't set headlines in bold: the main headline has weight 450.
- Do tighten large headlines (-0.02em); leave running text at normal spacing.
- Do make buttons fully rounded.
