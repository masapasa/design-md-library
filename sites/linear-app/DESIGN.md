---
version: alpha
name: "Linear"
description: "Design system of linear.app, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#08090a"
  surface: "#1a1a1b"
  inverse: "#e6eeff"
  text: "#f7f8f8"
  muted: "#8a8f98"
  border: "#1c1d1e"
  primary: "#e5e5e6"
  on-primary: "#08090a"
  link: "#828fff"
  accent-1: "#e4f222"
  accent-2: "#00b8cc"
typography:
  display:
    fontFamily: Inter
    fontSize: 44px
    fontWeight: 590
    lineHeight: 1
    letterSpacing: -0.01em
  h2:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: 590
    lineHeight: 1.25
    letterSpacing: -0.005em
  h3:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: 590
    lineHeight: 1.33
  h4:
    fontFamily: Inter
    fontSize: 19px
    fontWeight: 590
    lineHeight: 1.26
  body:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.56
  small:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.6
  nav:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.5
  button:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: 510
    lineHeight: 2.67
  phone:
    display:
      fontFamily: Inter
      fontSize: 24px
      fontWeight: 590
      lineHeight: 1
    h2:
      fontFamily: Inter
      fontSize: 20px
      fontWeight: 590
      lineHeight: 1.25
    h3:
      fontFamily: Inter
      fontSize: 16.1px
      fontWeight: 590
      lineHeight: 1.33
    h4:
      fontFamily: Inter
      fontSize: 15px
      fontWeight: 590
      lineHeight: 1.26
    body:
      fontFamily: Inter
      fontSize: 15px
      fontWeight: 400
      lineHeight: 1.56
rounded:
  sm: 4px
  md: 8px
  lg: 20px
  full: 9999px
spacing:
  2xs: 4px
  xs: 6px
  sm: 8px
  md: 10px
  lg: 16px
  xl: 20px
  2xl: 30px
  3xl: 46px
  gutter: 46px
motion:
  state-change:
    duration: 100ms
    timingFunction: ease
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
    height: 73px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 40px
    padding: 0 16px
  button-secondary:
    backgroundColor: "#1b1c1d"
    textColor: "#e3e4e6"
    rounded: "{rounded.full}"
    height: 28px
    padding: 0 8px
  panel:
    backgroundColor: "{colors.surface}"
  inverse-section:
    backgroundColor: "{colors.inverse}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
  highlight-1:
    backgroundColor: "{colors.accent-1}"
  highlight-2:
    backgroundColor: "{colors.accent-2}"
---

# Linear

## Overview

Linear has a dark interface: off-white (#f7f8f8) text on near-black (#08090a). Actions are very light gray (#e5e5e6), so color comes from pictures and small accents. Everything is set in Inter.

Measured with StyleGrab on https://linear.app/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#08090a):** near-black, the page itself, about 89 % of the page. The site calls it `--color-bg-level-0`.
- **Surface (#1a1a1b):** near-black, panels and cards that sit on the page, about 1 % of the page.
- **Inverse (#e6eeff):** cool very light gray, sections that switch to the opposite tone, about 3 % of the page.
- **Text (#f7f8f8):** off-white, headlines and running text. The site calls it `--color-fg-primary`.
- **Muted (#8a8f98):** cool gray, secondary text, captions and labels. The site calls it `--color-fg-tertiary`.
- **Border (#1c1d1e):** near-black, hairlines between areas.
- **Primary (#e5e5e6):** very light gray, the main button and other actions; text on it is #08090a. The site calls it `--color-button-invert-bg`.
- **Link (#828fff):** indigo, links in running text. The site calls it `--color-link-primary`.
- **Accent 1 (#e4f222):** vivid yellow, an accent for highlights and illustrations.
- **Accent 2 (#00b8cc):** cyan, an accent for highlights and illustrations. The site calls it `--color-teal`.

Largest gradient on the page: `linear-gradient(-4.24deg, rgb(8, 9, 10) 36.73%, rgba(0, 0, 0, 0) 70.47%)`.

## Typography

- **Inter** for headings, body text and navigation, weights 400, 510 and 590. It is free on Google Fonts.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Inter | 44px | 590 | 1 | -0.01em | 24px |
| Section headline | Inter | 32px | 590 | 1.25 | -0.005em | 20px |
| Card headline | Inter | 24px | 590 | 1.33 | 0 | 16.1px |
| Small headline | Inter | 19px | 590 | 1.26 | 0 | 15px |
| Running text | Inter | 18px | 400 | 1.56 | 0 | 15px |
| Small text | Inter | 15px | 400 | 1.6 | 0 | same |
| Navigation | Inter | 13px | 400 | 1.5 | 0 | same |
| Buttons | Inter | 15px | 510 | 2.67 | 0 | same |

## Layout

- Side margin 46px on large screens, 16px on phones.
- Sections have 128px of space above and below.
- Most used distances: 2px, 4px, 6px, 8px, 10px, 12px, 16px, 20px, 30px, 32px and 46px.
- The layout changes at 641px, 769px, 1025px, 1281px and 1536px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 12px 64px #08090a`
- `0 -1px 0 #000000`
- `0 0 0 1px rgba(255, 255, 255, 0.14), 0 0.5px 1px 1px rgba(0, 0, 0, 0.3)`

## Shapes

- Buttons: fully rounded.
- Radii on the page: 4px, 8px, 20px and full.

## Motion

Links and buttons change state in `100ms ease`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #e5e5e6, text #08090a, fully rounded, 40px high, border 1px solid #e5e5e6, 15px weight 510.
- **Second button:** background #1b1c1d, text #e3e4e6, fully rounded, 28px high, border 1px solid #3a3b3c, 12px weight 510.
- **Navigation bar:** 73px high, background #08090a, bottom line 1px solid #1c1d1e.

## Do's and Don'ts

- Do keep #e5e5e6 for the main action on a screen.
- Do use the accents (#e4f222 and #00b8cc) in small areas only.
- Do keep headlines at weight 590, not bolder.
- Do make buttons fully rounded.
