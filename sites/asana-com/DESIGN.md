---
version: alpha
name: "Asana"
description: "Design system of asana.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#fafafa"
  inverse: "#0d0d0d"
  text: "#0d0d0d"
  muted: "#3d3d3d"
  border: "#e7e7e7"
  primary: "#0d0d0d"
  on-primary: "#ffffff"
typography:
  display:
    fontFamily: TWK Lausanne
    fontSize: 102px
    fontWeight: 300
    lineHeight: 0.9
    letterSpacing: -0.025em
  h2:
    fontFamily: TWK Lausanne
    fontSize: 54px
    fontWeight: 300
    lineHeight: 1
    letterSpacing: -0.02em
  h3:
    fontFamily: TWK Lausanne
    fontSize: 24px
    fontWeight: 500
    lineHeight: 1.2
  body:
    fontFamily: TWK Lausanne
    fontSize: 20px
    fontWeight: 300
    lineHeight: 1.5
    letterSpacing: 0.02em
  small:
    fontFamily: TWK Lausanne
    fontSize: 13px
    fontWeight: 300
    lineHeight: 1.5
    letterSpacing: 0.02em
  nav:
    fontFamily: TWK Lausanne
    fontSize: 14px
    fontWeight: 500
    lineHeight: 2.57
  button:
    fontFamily: TWK Lausanne
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.5
  phone:
    display:
      fontFamily: TWK Lausanne
      fontSize: 48px
      fontWeight: 300
      lineHeight: 0.9
    h2:
      fontFamily: TWK Lausanne
      fontSize: 30px
      fontWeight: 300
      lineHeight: 1
    h3:
      fontFamily: TWK Lausanne
      fontSize: 18px
      fontWeight: 500
      lineHeight: 1.2
    body:
      fontFamily: TWK Lausanne
      fontSize: 15px
      fontWeight: 300
      lineHeight: 1.5
rounded:
  sm: 4px
  md: 7px
  lg: 8px
  xl: 20px
  full: 9999px
spacing:
  2xs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 40px
  3xl: 80px
  gutter: 48px
motion:
  state-change:
    duration: 300ms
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
    height: 68px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 50px
    padding: 12px 32px
  button-primary-hover:
    backgroundColor: "#6e6e6e"
  button-secondary:
    textColor: "{colors.text}"
    rounded: "{rounded.full}"
    height: 69px
    padding: 16px 16px
  card:
    backgroundColor: "{colors.background}"
    rounded: "{rounded.lg}"
  input:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    rounded: "{rounded.sm}"
    height: 50px
    padding: 0 16px
  panel:
    backgroundColor: "{colors.surface}"
  inverse-section:
    backgroundColor: "{colors.inverse}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
---

# Asana

## Overview

Asana has a light interface: near-black (#0d0d0d) text on white (#ffffff). Actions are near-black (#0d0d0d), so color comes from pictures and small accents. Everything is set in TWK Lausanne.

Measured with StyleGrab on https://asana.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 56 % of the page. The site calls it `--bg`.
- **Surface (#fafafa):** off-white, panels and cards that sit on the page, about 6 % of the page. The site calls it `--bg-medium-weak`.
- **Inverse (#0d0d0d):** near-black, sections that switch to the opposite tone, about 38 % of the page. The site calls it `--black-1000`.
- **Text (#0d0d0d):** near-black, headlines and running text. The site calls it `--text`.
- **Muted (#3d3d3d):** dark gray, secondary text, captions and labels. The site calls it `--text-medium`.
- **Border (#e7e7e7):** very light gray, hairlines between areas. The site calls it `--border`.
- **Primary (#0d0d0d):** near-black, the main button and other actions; text on it is #ffffff. The site calls it `--btn-primary-background`.

## Typography

- **TWK Lausanne** for headings, body text and navigation, weights 300, 400 and 500. It is sold by Weltkern. Without a license use Inter, which is free on Google Fonts and looks similar.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | TWK Lausanne | 102px | 300 | 0.9 | -0.025em | 48px |
| Section headline | TWK Lausanne | 54px | 300 | 1 | -0.02em | 30px |
| Card headline | TWK Lausanne | 24px | 500 | 1.2 | 0 | 18px |
| Running text | TWK Lausanne | 20px | 300 | 1.5 | 0.02em | 15px |
| Small text | TWK Lausanne | 13px | 300 | 1.5 | 0.02em | same |
| Navigation | TWK Lausanne | 14px | 500 | 2.57 | 0 | same |
| Buttons | TWK Lausanne | 16px | 500 | 1.5 | 0 | same |

## Layout

- Side margin 48px on large screens, 24px on phones.
- Sections have 120px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 2px, 4px, 8px, 12px, 14px, 16px, 24px, 32px, 40px, 80px and 120px.
- The layout changes at 480px, 768px, 960px, 1120px, 1280px and 1440px.

## Elevation & Depth

The design is flat: no drop shadows. Areas are separated by hairlines in #e7e7e7.

## Shapes

- Buttons: fully rounded.
- Cards: 8px radius.
- Text fields: 4px radius.
- Radii on the page: 4px, 7px, 8px, 20px and full.

## Motion

Links and buttons change state in `300ms ease`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #0d0d0d, text #ffffff, fully rounded, 50px high, 16px weight 500; on hover background #6e6e6e.
- **Second button:** no background, text #0d0d0d, fully rounded, 69px high, border 1px solid #6e6e6e, 16px weight 500.
- **Card:** background #ffffff, 8px radius, border 1px solid #e7e7e7.
- **Text field:** background #ffffff, 4px radius, 50px high, border 1px solid #cfcfcf; in focus 1px solid #101010.
- **Navigation bar:** 68px high, background #ffffff, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #0d0d0d for the main action on a screen.
- Don't add further colors: the page gets by with the ones above.
- Don't set headlines in bold: the main headline has weight 300.
- Do tighten large headlines (-0.025em); leave running text at normal spacing.
- Don't add drop shadows.
- Do make buttons fully rounded.
