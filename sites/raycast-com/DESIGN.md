---
version: alpha
name: "Raycast"
description: "Design system of raycast.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#07080a"
  surface: "#202123"
  text: "#ffffff"
  muted: "#6a6b6c"
  border: "#161719"
  primary: "#e6e6e6"
  on-primary: "#2f3031"
  link: "#ff6363"
  accent-1: "#8cd6ff"
typography:
  display:
    fontFamily: Inter
    fontSize: 64px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: -0.02em
  h2:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: 500
    letterSpacing: 0.01em
  h3:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.5
  body:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.6
    letterSpacing: 0.014em
  nav:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 500
    letterSpacing: 0.014em
  button:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.14
    letterSpacing: 0.014em
  code:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: 400
    lineHeight: 1
  phone:
    display:
      fontFamily: Inter
      fontSize: 36px
      fontWeight: 600
      lineHeight: 1
    h2:
      fontFamily: Inter
      fontSize: 18px
      fontWeight: 500
    h3:
      fontFamily: Inter
      fontSize: 15px
      fontWeight: 500
      lineHeight: 1.5
    body:
      fontFamily: Inter
      fontSize: 14px
      fontWeight: 400
      lineHeight: 1.5
rounded:
  2xs: 6px
  xs: 8px
  sm: 11px
  md: 12px
  lg: 16px
  xl: 18px
  2xl: 26px
  full: 9999px
spacing:
  2xs: 4px
  xs: 6px
  sm: 8px
  md: 12px
  lg: 15px
  xl: 20px
  2xl: 40px
  3xl: 224px
  gutter: 24px
  container: 1204px
motion:
  state-change:
    duration: 200ms
    timingFunction: ease-in-out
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
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.xs}"
    height: 36px
    padding: 8px 12px
  button-primary-hover:
    backgroundColor: "{colors.text}"
  card:
    backgroundColor: "{colors.background}"
    rounded: "{rounded.2xl}"
    padding: 16px
  input:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    rounded: "{rounded.xl}"
    height: 37px
    padding: 0 4px
  panel:
    backgroundColor: "{colors.surface}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
  highlight-1:
    backgroundColor: "{colors.accent-1}"
---

# Raycast

## Overview

Raycast has a dark interface: white (#ffffff) text on cool near-black (#07080a). Actions are very light gray (#e6e6e6), so color comes from pictures and small accents. Everything is set in Inter.

Measured with StyleGrab on https://www.raycast.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#07080a):** cool near-black, the page itself, about 97 % of the page. The site calls it `--color-bg`.
- **Surface (#202123):** cool near-black, panels and cards that sit on the page, about 2 % of the page.
- **Text (#ffffff):** white, headlines and running text. The site calls it `--Base-White`.
- **Muted (#6a6b6c):** dark gray, secondary text, captions and labels. The site calls it `--grey-300`.
- **Border (#161719):** cool near-black, hairlines between areas.
- **Primary (#e6e6e6):** very light gray, the main button and other actions; text on it is #2f3031. The site calls it `--grey-50`.
- **Link (#ff6363):** vivid red, links in running text. The site calls it `--red-dark`.
- **Accent 1 (#8cd6ff):** blue, an accent for highlights and illustrations.

Largest gradient on the page: `linear-gradient(color(srgb 0.0666667 0.0705882 0.0901961 / 0.96), color(srgb 0.0666667 0.0705882 0.0901961 / 0.98))`.

## Typography

- **Inter** for headings, body text, code and navigation, weights 400, 500 and 600. It is free on Google Fonts.
- **SF Pro Text** for small parts of the page, weights 500 and 700. It is installed on Apple devices; elsewhere Inter, free on Google Fonts, looks similar.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Inter | 64px | 600 | 1 | -0.02em | 36px |
| Section headline | Inter | 20px | 500 | normal | 0.01em | 18px |
| Card headline | Inter | 16px | 500 | 1.5 | 0 | 15px |
| Running text | Inter | 15px | 400 | 1.5 | 0 | 14px |
| Small text | Inter | 14px | 500 | 1.6 | 0.014em | same |
| Navigation | Inter | 14px | 500 | normal | 0.014em | same |
| Buttons | Inter | 14px | 500 | 1.14 | 0.014em | same |
| Code | Inter | 11px | 400 | 1 | 0 | same |

## Layout

- Content is at most 1204px wide and centered.
- Side margin 24px.
- Sections have 224px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 2px, 4px, 6px, 8px, 12px, 15px, 16px, 20px, 24px, 40px and 48px.
- The layout changes at 480px, 720px, 768px, 840px, 880px and 1064px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 1.5px 0.5px 2.5px rgba(0, 0, 0, 0.4), 0 0 0.5px 1px #000000, inset 0 2px 1px 1px rgba(0, 0, 0, 0.25), inset 0 1px 1px 1px rgba(255, 255, 255, 0.2)`
- `0 16px 48px 8px rgba(0, 0, 0, 0.2), 0 0 0 0.5px rgba(0, 0, 0, 0.75), 0 4px 8px rgba(0, 0, 0, 0.4), 0 12px 32px rgba(0, 0, 0, 0.8)`
- `inset 0 1px 0 rgba(255, 255, 255, 0.1)`

## Shapes

- Buttons: 8px radius.
- Cards: 26px radius.
- Text fields: 18px radius.
- Radii on the page: 6px, 8px, 11px, 12px, 16px, 18px, 26px and full.

## Motion

Links and buttons change state in `200ms ease-in-out`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #e6e6e6, text #2f3031, 8px radius, 36px high, border 2px solid #737373, 14px weight 500; on hover background #ffffff.
- **Card:** background #07080a, 26px radius, border 0.5px solid #020203, shadow `0 16px 48px 8px rgba(0, 0, 0, 0.2), 0 0 0 0.5px rgba(0, 0, 0, 0.75), 0 4px 8px rgba(0, 0, 0, 0.4), 0 12px 32px rgba(0, 0, 0, 0.8)`, 16px padding.
- **Text field:** background #07080a, 18px radius, 37px high, border 0.5px solid #050608.

## Do's and Don'ts

- Do keep #e6e6e6 for the main action on a screen.
- Do use the accents (#8cd6ff) in small areas only.
- Do keep headlines at weight 600, not bolder.
- Do tighten large headlines (-0.02em); leave running text at normal spacing.
- Do round buttons by 8px, not more.
- Don't copy this one: muted text on the page (#6a6b6c on #07080a) has a contrast of 3.75 : 1, below the 4.5 : 1 that WCAG AA asks for small text; #797778 would pass.
- Don't copy this one: placeholder in a field (#6a6b6c on #07080a) has a contrast of 3.75 : 1, below the 4.5 : 1 that WCAG AA asks for small text; #797778 would pass.
