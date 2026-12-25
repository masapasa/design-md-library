---
version: alpha
name: "monday.com"
description: "Design system of monday.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#f3f4f5"
  text: "#000000"
  muted: "#7c7b7b"
  border: "#eeeef0"
  primary: "#6161ff"
  on-primary: "#ffffff"
  accent-1: "#9450fd"
typography:
  display:
    fontFamily: Poppins
    fontSize: 56px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: -0.04em
  h2:
    fontFamily: Poppins
    fontSize: 56px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: -0.03em
  h3:
    fontFamily: Poppins
    fontSize: 44px
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: -0.02em
  body:
    fontFamily: Poppins
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: Poppins
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.6
  nav:
    fontFamily: Poppins
    fontSize: 14px
    fontWeight: 300
    lineHeight: 1
  button:
    fontFamily: Poppins
    fontSize: 13px
    fontWeight: 300
    lineHeight: 1.2
  phone:
    display:
      fontFamily: Poppins
      fontSize: 33.3px
      fontWeight: 400
      lineHeight: 1.2
    h2:
      fontFamily: Poppins
      fontSize: 32px
      fontWeight: 400
      lineHeight: 1.2
    h3:
      fontFamily: Poppins
      fontSize: 24px
      fontWeight: 400
      lineHeight: 1.1
rounded:
  sm: 8px
  md: 10px
  lg: 16px
  xl: 24px
  full: 9999px
spacing:
  2xs: 8px
  xs: 10px
  sm: 16px
  md: 20px
  lg: 32px
  xl: 40px
  2xl: 64px
  3xl: 80px
  gutter: 40px
motion:
  state-change:
    duration: 250ms
    timingFunction: ease-in-out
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
    padding: 12px 16px
  button-primary-hover:
    backgroundColor: "#472fec"
  button-secondary:
    backgroundColor: "{colors.text}"
    textColor: "{colors.background}"
    rounded: "{rounded.full}"
    height: 50px
    padding: 14px 32px
  card:
    backgroundColor: "{colors.background}"
    rounded: "{rounded.xl}"
    padding: 12px
  panel:
    backgroundColor: "{colors.surface}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
  highlight-1:
    backgroundColor: "{colors.accent-1}"
---

# monday.com

## Overview

monday.com has a light interface: black (#000000) text on white (#ffffff), with vivid indigo (#6161ff) for actions. Everything is set in Poppins.

Measured with StyleGrab on https://monday.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 75 % of the page. The site calls it `--white`.
- **Surface (#f3f4f5):** very light gray, panels and cards that sit on the page, about 24 % of the page. The site calls it `--surface-light`.
- **Text (#000000):** black, headlines and running text. The site calls it `--text-color--black`.
- **Muted (#7c7b7b):** gray, secondary text, captions and labels. The site calls it `--grey-ink`.
- **Border (#eeeef0):** very light gray, hairlines between areas.
- **Primary (#6161ff):** vivid indigo, the main button and other actions; text on it is #ffffff. The site calls it `--purple`.
- **Accent 1 (#9450fd):** vivid violet, an accent for highlights and illustrations. The site calls it `--bright-purple`.

Largest gradient on the page: `linear-gradient(90deg, rgb(243, 244, 245), rgba(243, 244, 245, 0))`.

## Typography

- **Poppins** for headings, body text and navigation, weights 300, 400, 500 and 600. It is free on Google Fonts.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Poppins | 56px | 400 | 1.2 | -0.04em | 33.3px |
| Section headline | Poppins | 56px | 400 | 1.2 | -0.03em | 32px |
| Card headline | Poppins | 44px | 400 | 1.1 | -0.02em | 24px |
| Running text | Poppins | 16px | 400 | 1.5 | 0 | same |
| Small text | Poppins | 14px | 400 | 1.6 | 0 | same |
| Navigation | Poppins | 14px | 300 | 1 | 0 | same |
| Buttons | Poppins | 13px | 300 | 1.2 | 0 | same |

## Layout

- Side margin 40px on large screens, 16px on phones.
- Sections have 64px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 8px, 10px, 12px, 16px, 20px, 24px, 32px, 40px, 48px, 64px and 80px.
- The layout changes at 768px, 1280px, 1440px and 1920px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 20px 40px rgba(0, 0, 0, 0.1)`
- `0 1.5px 8px rgba(0, 0, 0, 0.1)`
- `0 2px 7px rgba(0, 0, 0, 0.1)`

## Shapes

- Buttons: fully rounded.
- Cards: 24px radius.
- Radii on the page: 8px, 10px, 16px, 24px and full.

## Motion

Links and buttons change state in `250ms ease-in-out`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #6161ff, text #ffffff, fully rounded, 42px high, border 1px solid #6161ff, 13px weight 300; on hover background #472fec.
- **Second button:** background #000000, text #ffffff, fully rounded, 50px high, border 1px solid #000000, 16px weight 400.
- **Card:** background #ffffff, 24px radius, 12px padding.
- **Navigation bar:** 72px high, background #ffffff, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #6161ff for the main action on a screen.
- Do use the accents (#9450fd) in small areas only.
- Don't set headlines in bold: the main headline has weight 400.
- Do tighten large headlines (-0.04em); leave running text at normal spacing.
- Do make buttons fully rounded.
- Don't copy this one: muted text on the page (#7c7b7b on #ffffff) has a contrast of 4.22 : 1, below the 4.5 : 1 that WCAG AA asks for small text; #767575 would pass.
