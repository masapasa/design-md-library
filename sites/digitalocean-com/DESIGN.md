---
version: alpha
name: "DigitalOcean"
description: "Design system of digitalocean.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#000000"
  surface: "#000f0f"
  text: "#e5eceb"
  heading: "#f4f5f5"
  border: "#181919"
  primary: "#6fe0ed"
  on-primary: "#000000"
  accent-1: "#45cac1"
  accent-2: "#daa549"
typography:
  display:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: 800
    lineHeight: 1.17
    letterSpacing: -0.021em
  h2:
    fontFamily: Plus Jakarta Sans
    fontSize: 36px
    fontWeight: 800
    lineHeight: 1.33
    letterSpacing: -0.028em
  h3:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: 700
    lineHeight: 1.33
  body:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.43
  nav:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.5
  button:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.5
  phone:
    display:
      fontFamily: Plus Jakarta Sans
      fontSize: 28px
      fontWeight: 800
      lineHeight: 1.17
    h2:
      fontFamily: Plus Jakarta Sans
      fontSize: 28px
      fontWeight: 800
      lineHeight: 1.33
rounded:
  sm: 8px
  md: 16px
  full: 9999px
spacing:
  2xs: 4px
  xs: 6px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 20px
  2xl: 32px
  3xl: 40px
motion:
  state-change:
    duration: 300ms
    timingFunction: ease-in-out
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
  heading:
    textColor: "{colors.heading}"
    typography: "{typography.h2}"
  navigation:
    backgroundColor: "{colors.background}"
    height: 109px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 40px
    padding: 7px 24px
  button-primary-hover:
    backgroundColor: "#1aafbf"
  button-secondary:
    backgroundColor: "{colors.heading}"
    textColor: "{colors.background}"
    rounded: "{rounded.full}"
    height: 40px
    padding: 7px 24px
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: 32px
  panel:
    backgroundColor: "{colors.surface}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
  highlight-1:
    backgroundColor: "{colors.accent-1}"
  highlight-2:
    backgroundColor: "{colors.accent-2}"
---

# DigitalOcean

## Overview

DigitalOcean has a dark interface: cool very light gray (#e5eceb) text on black (#000000), with cyan (#6fe0ed) for actions. Headlines are set in Plus Jakarta Sans, running text in Inter.

Measured with StyleGrab on https://www.digitalocean.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#000000):** black, the page itself, about 85 % of the page. The site calls it `--primary-black`.
- **Surface (#000f0f):** cool near-black, panels and cards that sit on the page, about 14 % of the page. The site calls it `--deep-100`.
- **Text (#e5eceb):** cool very light gray, headlines and running text. The site calls it `--deep-950`.
- **Heading (#f4f5f5):** very light gray, headlines. The site calls it `--text-on-color`.
- **Border (#181919):** near-black, hairlines between areas.
- **Primary (#6fe0ed):** cyan, the main button and other actions; text on it is #000000. The site calls it `--foam-200`.
- **Accent 1 (#45cac1):** teal, an accent for highlights and illustrations. The site calls it `--primary-cyan`.
- **Accent 2 (#daa549):** amber, an accent for highlights and illustrations. The site calls it `--tentacle-500`.

Largest gradient on the page: `radial-gradient(100% 100% at 50% 0px, rgba(201, 238, 242, 0.75) 0px, rgba(48, 203, 217, 0.6) 10%, rgba(135, 155, 66, 0.3) 50%, rgba(0, 0, 0, 0) 100%)`.

## Typography

- **Inter** for body text and navigation, weights 400, 500 and 700. It is free on Google Fonts.
- **Plus Jakarta Sans** for headings, weights 700 and 800. It is free on Google Fonts.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Plus Jakarta Sans | 48px | 800 | 1.17 | -0.021em | 28px |
| Section headline | Plus Jakarta Sans | 36px | 800 | 1.33 | -0.028em | 28px |
| Card headline | Plus Jakarta Sans | 24px | 700 | 1.33 | 0 | same |
| Running text | Inter | 16px | 400 | 1.5 | 0 | same |
| Small text | Inter | 14px | 400 | 1.43 | 0 | same |
| Navigation | Inter | 14px | 500 | 1.5 | 0 | same |
| Buttons | Inter | 16px | 500 | 1.5 | 0 | same |

## Layout

- Distances follow a 8px grid.
- Most used distances: 2px, 4px, 6px, 8px, 12px, 16px, 20px, 24px, 32px, 40px and 64px.
- The layout changes at 425px, 604px, 768px, 1024px, 1280px and 1440px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 0 6px #f4f5f5`

## Shapes

- Buttons: fully rounded.
- Cards: 16px radius.
- Radii on the page: 8px, 16px and full.

## Motion

Links and buttons change state in `300ms ease-in-out`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #6fe0ed, text #000000, fully rounded, 40px high, 16px weight 500; on hover background #1aafbf.
- **Second button:** background #f4f5f5, text #000000, fully rounded, 40px high, 16px weight 500; the page shows it on a picture.
- **Card:** background #000f0f, 16px radius, 32px padding.
- **Navigation bar:** 109px high, background #000000, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #6fe0ed for the main action on a screen.
- Do use the accents (#45cac1 and #daa549) in small areas only.
- Do keep headlines heavy (weight 800).
- Do tighten large headlines (-0.021em); leave running text at normal spacing.
- Do make buttons fully rounded.
