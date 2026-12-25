---
version: alpha
name: "Sentry"
description: "Design system of sentry.io, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#efefef"
  inverse: "#000000"
  text: "#191919"
  heading: "#000000"
  border: "#e5e5e5"
  primary: "#ff4bc1"
  on-primary: "#000000"
  link: "#000000"
  accent-1: "#a3e81c"
  accent-2: "#fabd01"
  accent-3: "#98c379"
  accent-4: "#7553ff"
  accent-5: "#ff9838"
  dark:
    background: "#191919"
    surface: "#181225"
    inverse: "#efefef"
    text: "#ffffff"
    muted: "#7f848e"
    border: "#000000"
    primary: "#ff4bc1"
    on-primary: "#000000"
    link: "#ffffff"
typography:
  display:
    fontFamily: Wonky Chonk
    fontSize: 300.8px
    fontWeight: 400
    lineHeight: 0.7
  h2:
    fontFamily: Wonky Chonk
    fontSize: 187.2px
    fontWeight: 400
    lineHeight: 0.8
  h3:
    fontFamily: Rubik
    fontSize: 30px
    fontWeight: 700
    lineHeight: 1.2
  body:
    fontFamily: Rubik
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: Rubik
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.3
  nav:
    fontFamily: Rubik
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.43
  button:
    fontFamily: Rubik
    fontSize: 14px
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: 0.05em
  code:
    fontFamily: ui-monospace
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.55
  phone:
    display:
      fontFamily: Wonky Chonk
      fontSize: 132.6px
      fontWeight: 400
      lineHeight: 0.7
    h2:
      fontFamily: Wonky Chonk
      fontSize: 70.2px
      fontWeight: 400
      lineHeight: 0.8
    h3:
      fontFamily: Rubik
      fontSize: 24px
      fontWeight: 700
      lineHeight: 1.2
rounded:
  sm: 8px
  md: 16px
  full: 9999px
spacing:
  xs: 4px
  sm: 7px
  md: 10px
  lg: 14px
  xl: 24px
  2xl: 48px
  3xl: 64px
  gutter: 24px
  container: 973px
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
  link:
    textColor: "{colors.link}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 40px
    padding: 7px 14px
  button-secondary:
    backgroundColor: "{colors.inverse}"
    textColor: "#ffffff"
    rounded: "{rounded.full}"
    height: 40px
    padding: 7px 14px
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
  highlight-4:
    backgroundColor: "{colors.accent-4}"
  highlight-5:
    backgroundColor: "{colors.accent-5}"
  page-dark:
    backgroundColor: "{colors.dark.background}"
    textColor: "{colors.dark.text}"
  panel-dark:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.muted}"
  button-primary-dark:
    backgroundColor: "{colors.dark.primary}"
    textColor: "{colors.dark.on-primary}"
  divider-dark:
    backgroundColor: "{colors.dark.border}"
  link-dark:
    textColor: "{colors.dark.link}"
  inverse-section-dark:
    backgroundColor: "{colors.dark.inverse}"
---

# Sentry

## Overview

Sentry has a light interface: near-black (#191919) text on very light gray (#efefef), with vivid pink (#ff4bc1) for actions. Headlines are set in Wonky Chonk, running text in Rubik. There is a dark theme too in the style sheet, shown with a "dark" class.

Measured with StyleGrab on https://sentry.io/welcome/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#efefef):** very light gray, the page itself, about 87 % of the page. The site calls it `--background`.
- **Inverse (#000000):** black, sections that switch to the opposite tone, about 7 % of the page. The site calls it `--c-black`.
- **Text (#191919):** near-black, headlines and running text. The site calls it `--c-ink`.
- **Heading (#000000):** black, headlines. The site calls it `--c-black`.
- **Border (#e5e5e5):** very light gray, hairlines between areas. The site calls it `--border`.
- **Primary (#ff4bc1):** vivid pink, the main button and other actions; text on it is #000000. The site calls it `--c-pink`.
- **Link (#000000):** black, links in running text. The site calls it `--c-black`.
- **Accent 1 (#a3e81c):** vivid lime green, an accent for highlights and illustrations. The site calls it `--c-green`.
- **Accent 2 (#fabd01):** vivid yellow, an accent for highlights and illustrations. The site calls it `--c-yellow`.
- **Accent 3 (#98c379):** lime green, an accent for highlights and illustrations.
- **Accent 4 (#7553ff):** vivid indigo, an accent for highlights and illustrations.
- **Accent 5 (#ff9838):** orange, an accent for highlights and illustrations.

### Dark theme

- **Background (#191919):** near-black.
- **Surface (#181225):** deep violet.
- **Inverse (#efefef):** very light gray.
- **Text (#ffffff):** white.
- **Muted (#7f848e):** cool gray.
- **Border (#000000):** black.
- **Primary (#ff4bc1):** vivid pink.
- **Link (#ffffff):** white.

## Typography

- **Rubik** for headings, body text and navigation, weights 400, 500 and 700. It is free on Google Fonts.
- **Wonky Chonk** for headings, weight 400. Check its license before you use it.
- **System monospace** for code, weight 400. The visitor's own system font.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Wonky Chonk | 300.8px | 400 | 0.7 | 0 | 132.6px |
| Section headline | Wonky Chonk | 187.2px | 400 | 0.8 | 0 | 70.2px |
| Card headline | Rubik | 30px | 700 | 1.2 | 0 | 24px |
| Running text | Rubik | 16px | 400 | 1.5 | 0 | same |
| Small text | Rubik | 14px | 400 | 1.3 | 0 | same |
| Navigation | Rubik | 14px | 500 | 1.43 | 0 | same |
| Buttons | Rubik | 14px | 700 | 1.25 | 0.05em | same |
| Code | System monospace | 15px | 400 | 1.55 | 0 | same |

## Layout

- Content is at most 973px wide and centered.
- Side margin 24px on large screens, 28px on phones.
- Sections have 64px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 4px, 7px, 8px, 10px, 12px, 14px, 16px, 24px, 48px, 64px and 72px.
- The layout changes at 640px, 768px, 900px, 1024px, 1280px and 1536px.

## Elevation & Depth

Shadows in use, strongest first:

- `8px 8px 0 #000000`

## Shapes

- Buttons: fully rounded.
- Radii on the page: 8px, 16px and full.

## Motion

Links and buttons change state in `150ms ease`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #ff4bc1, text #000000, fully rounded, 40px high, border 4px solid #000000, 14px weight 700, capital letters.
- **Second button:** background #000000, text #ffffff, fully rounded, 40px high, 14px weight 500, capital letters.

## Do's and Don'ts

- Do keep #ff4bc1 for the main action on a screen.
- Do use the accents (#a3e81c, #fabd01, #98c379, #7553ff and #ff9838) in small areas only.
- Don't set headlines in bold: the main headline has weight 400.
- Do make buttons fully rounded.
