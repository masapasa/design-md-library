---
version: alpha
name: "Render"
description: "Design system of render.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#efefff"
  text: "#0d0d0d"
  muted: "#4d4d4d"
  border: "#e6e6e6"
  primary: "#0d0d0d"
  on-primary: "#ffffff"
  link: "#581ccb"
  accent-1: "#6c35f5"
  accent-2: "#0b7d55"
  accent-3: "#5cffb8"
  accent-4: "#009e7a"
  dark:
    background: "#0d0d0d"
    surface: "#141414"
    text: "#ffffff"
    muted: "#c7c7c7"
    border: "#252525"
    primary: "#ffffff"
    on-primary: "#0d0d0d"
    link: "#b3b1fa"
typography:
  display:
    fontFamily: PP Neue Montreal
    fontSize: 80px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: -0.03em
  h2:
    fontFamily: PP Neue Montreal
    fontSize: 64px
    fontWeight: 500
    lineHeight: 1.06
    letterSpacing: -0.03em
  h3:
    fontFamily: PP Neue Montreal
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.015em
  body:
    fontFamily: PP Neue Montreal
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.44
    letterSpacing: 0.005em
  small:
    fontFamily: PP Neue Montreal
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0.01em
  nav:
    fontFamily: PP Neue Montreal
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.43
  button:
    fontFamily: PP Neue Montreal
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.43
  phone:
    display:
      fontFamily: PP Neue Montreal
      fontSize: 44px
      fontWeight: 500
      lineHeight: 1
    h2:
      fontFamily: PP Neue Montreal
      fontSize: 40px
      fontWeight: 500
      lineHeight: 1.06
rounded:
  sm: 2px
  md: 4px
spacing:
  2xs: 4px
  xs: 5px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 21px
  2xl: 32px
  3xl: 48px
  gutter: 32px
motion:
  state-change:
    duration: 150ms
    timingFunction: cubic-bezier(0.4, 0, 0.2, 1)
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
  caption:
    textColor: "{colors.muted}"
    typography: "{typography.small}"
  link:
    textColor: "{colors.link}"
  navigation:
    backgroundColor: "{colors.background}"
    height: 60px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    height: 36px
    padding: 0 12px
  button-secondary:
    textColor: "{colors.link}"
    rounded: "{rounded.sm}"
    height: 22px
    padding: 0 6px
  panel:
    backgroundColor: "{colors.surface}"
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
---

# Render

## Overview

Render has a light interface: near-black (#0d0d0d) text on white (#ffffff). Actions are near-black (#0d0d0d), so color comes from pictures and small accents. Everything is set in PP Neue Montreal. There is a dark theme too, which follows the visitor's system setting.

Measured with StyleGrab on https://render.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 97 % of the page. The site calls it `--color-white`.
- **Surface (#efefff):** cool very light gray, panels and cards that sit on the page, about 1 % of the page. The site calls it `--color-promo-bg`.
- **Text (#0d0d0d):** near-black, headlines and running text. The site calls it `--color-text-primary`.
- **Muted (#4d4d4d):** dark gray, secondary text, captions and labels. The site calls it `--color-text-secondary`.
- **Border (#e6e6e6):** very light gray, hairlines between areas.
- **Primary (#0d0d0d):** near-black, the main button and other actions; text on it is #ffffff. The site calls it `--color-text-primary`.
- **Link (#581ccb):** vivid violet, links in running text. The site calls it `--color-link`.
- **Accent 1 (#6c35f5):** vivid violet, an accent for highlights and illustrations. The site calls it `--color-focus`.
- **Accent 2 (#0b7d55):** green, an accent for highlights and illustrations. The site calls it `--color-product-success`.
- **Accent 3 (#5cffb8):** green, an accent for highlights and illustrations. The site calls it `--color-green-200`.
- **Accent 4 (#009e7a):** green, an accent for highlights and illustrations. The site calls it `--color-green-500`.

### Dark theme

- **Background (#0d0d0d):** near-black.
- **Surface (#141414):** near-black.
- **Text (#ffffff):** white.
- **Muted (#c7c7c7):** light gray.
- **Border (#252525):** near-black.
- **Primary (#ffffff):** white.
- **Link (#b3b1fa):** indigo.

Largest gradient on the page: `linear-gradient(to right, color(srgb 0.0509804 0.0509804 0.0509804 / 0.16) 1px, rgba(0, 0, 0, 0) 1px), linear-gradient(color(srgb 0.0509804 0.0509804 0.0509804 / 0.16) 1px, rgba(0, 0, 0, 0) 1px), linear-gradient(to right, color(srgb 0.0509804 0.0509804 0.0509804 / 0.06) 1px, rgba(0, 0, 0, 0) 1px), linear-gradient(color(srgb 0.0509804 0.0509804 0.0509804 / 0.06) 1px, rgba(0, 0, 0, 0) 1px)`.

## Typography

- **PP Neue Montreal** for headings, body text and navigation, weights 400 and 500. It is sold by Pangram Pangram. Without a license use Inter, which is free on Google Fonts and looks similar.
- **PP Neue Montreal Mono** for small parts of the page, weight 400. It is sold by Pangram Pangram. Without a license use DM Mono, which is free on Google Fonts and looks similar.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | PP Neue Montreal | 80px | 500 | 1 | -0.03em | 44px |
| Section headline | PP Neue Montreal | 64px | 500 | 1.06 | -0.03em | 40px |
| Card headline | PP Neue Montreal | 20px | 500 | 1.2 | -0.015em | same |
| Running text | PP Neue Montreal | 18px | 400 | 1.44 | 0.005em | same |
| Small text | PP Neue Montreal | 16px | 400 | 1.5 | 0.01em | same |
| Navigation | PP Neue Montreal | 14px | 500 | 1.43 | 0 | same |
| Buttons | PP Neue Montreal | 14px | 500 | 1.43 | 0 | same |

## Layout

- Side margin 32px on large screens, 16px on phones.
- Sections have 64px of space above and below.
- Most used distances: 4px, 5px, 6px, 8px, 12px, 16px, 17px, 21px, 24px, 32px and 48px.
- The layout changes at 640px, 768px, 1024px, 1180px, 1440px and 1600px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 1px 1px rgba(0, 0, 0, 0.05), 0 10px 12px rgba(0, 0, 0, 0.22)`
- `0 10px 30px -16px rgba(0, 0, 0, 0.3)`
- `0 0 0 3px rgba(106, 50, 248, 0.14), 0 10px 24px -14px rgba(0, 0, 0, 0.22)`

## Shapes

- Buttons: 2px radius.
- Radii on the page: 2px and 4px.

## Motion

Links and buttons change state in `150ms cubic-bezier(0.4, 0, 0.2, 1)`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #0d0d0d, text #ffffff, 2px radius, 36px high, 14px weight 500.
- **Second button:** no background, text #581ccb, 2px radius, 22px high, border 1px solid #581ccb, 12px weight 400.
- **Navigation bar:** 60px high, background #ffffff, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #0d0d0d for the main action on a screen.
- Do use the accents (#6c35f5, #0b7d55, #5cffb8 and #009e7a) in small areas only.
- Do keep headlines at weight 500, not bolder.
- Do tighten large headlines (-0.03em); leave running text at normal spacing.
- Do round buttons by 2px, not more.
