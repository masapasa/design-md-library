---
version: alpha
name: "Atlassian"
description: "Design system of atlassian.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#f8f8f8"
  text: "#292a2e"
  heading: "#101214"
  border: "#dddee1"
  primary: "#1868db"
  on-primary: "#ffffff"
  accent-1: "#4c6b1f"
  accent-2: "#c75300"
  accent-3: "#d3f1a7"
  accent-4: "#1558bc"
  accent-5: "#803fa5"
typography:
  display:
    fontFamily: Charlie Display
    fontSize: 64px
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: -0.02em
  h2:
    fontFamily: Charlie Display
    fontSize: 48px
    fontWeight: 500
    lineHeight: 1.16
    letterSpacing: -0.02em
  h3:
    fontFamily: Charlie Display
    fontSize: 32px
    fontWeight: 500
    lineHeight: 1.24
  body:
    fontFamily: Charlie Text
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.56
    letterSpacing: -0.01em
  small:
    fontFamily: Charlie Display
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: 0.03em
  nav:
    fontFamily: Charlie Text
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1
  button:
    fontFamily: Charlie Text
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.2
  phone:
    display:
      fontFamily: Charlie Display
      fontSize: 44px
      fontWeight: 500
      lineHeight: 1.04
    h2:
      fontFamily: Charlie Display
      fontSize: 32px
      fontWeight: 500
      lineHeight: 1.16
    h3:
      fontFamily: Charlie Display
      fontSize: 20px
      fontWeight: 500
      lineHeight: 1.24
rounded:
  sm: 3px
  md: 20px
  full: 9999px
spacing:
  2xs: 4px
  xs: 8px
  sm: 10px
  md: 16px
  lg: 20px
  xl: 32px
  2xl: 40px
  3xl: 64px
  gutter: 25px
motion:
  state-change:
    duration: 150ms
    timingFunction: cubic-bezier(0.4, 0, 0, 1)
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
    height: 68px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 48px
    padding: 10px 26px
  button-primary-hover:
    backgroundColor: "#123263"
  button-secondary:
    textColor: "{colors.heading}"
    rounded: "{rounded.full}"
    height: 48px
    padding: 10px 26px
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
  highlight-5:
    backgroundColor: "{colors.accent-5}"
---

# Atlassian

## Overview

Atlassian has a light interface: cool near-black (#292a2e) text on white (#ffffff), with vivid blue (#1868db) for actions. Headlines are set in Charlie Display, running text in Charlie Text.

Measured with StyleGrab on https://www.atlassian.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 76 % of the page. The site calls it `--ds-background-input`.
- **Surface (#f8f8f8):** off-white, panels and cards that sit on the page, about 7 % of the page. The site calls it `--ds-surface-sunken`.
- **Text (#292a2e):** cool near-black, headlines and running text. The site calls it `--ds-text`.
- **Heading (#101214):** cool near-black, headlines. The site calls it `--wac-color-heading`.
- **Border (#dddee1):** cool very light gray, hairlines between areas. The site calls it `--ds-surface-pressed`.
- **Primary (#1868db):** vivid blue, the main button and other actions; text on it is #ffffff. The site calls it `--ds-icon-brand`.
- **Accent 1 (#4c6b1f):** lime green, an accent for highlights and illustrations. The site calls it `--ds-background-accent-lime-bolder-hovered`.
- **Accent 2 (#c75300):** orange, an accent for highlights and illustrations.
- **Accent 3 (#d3f1a7):** lime green, an accent for highlights and illustrations. The site calls it `--ds-background-accent-lime-subtler`.
- **Accent 4 (#1558bc):** vivid blue, an accent for highlights and illustrations. The site calls it `--ds-background-brand-bold-hovered`.
- **Accent 5 (#803fa5):** purple, an accent for highlights and illustrations. The site calls it `--ds-background-accent-purple-bolder-hovered`.

## Typography

- **Charlie Text** for body text and navigation, weights 400, 500 and 700. Check its license before you use it.
- **Charlie Display** for headings, weights 400 and 500. Check its license before you use it.
- **Atlassian Mono** for small parts of the page, weights 500 and 700. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Charlie Display | 64px | 500 | 1.04 | -0.02em | 44px |
| Section headline | Charlie Display | 48px | 500 | 1.16 | -0.02em | 32px |
| Card headline | Charlie Display | 32px | 500 | 1.24 | 0 | 20px |
| Running text | Charlie Text | 16px | 400 | 1.56 | -0.01em | same |
| Small text | Charlie Display | 14px | 400 | 1 | 0.03em | same |
| Navigation | Charlie Text | 16px | 400 | 1 | 0 | same |
| Buttons | Charlie Text | 20px | 400 | 1.2 | 0 | same |

## Layout

- Side margin 25px on large screens, 32px on phones.
- Sections have 64px of space above and below.
- Distances follow a 8px grid.
- Most used distances: 4px, 8px, 10px, 16px, 19px, 20px, 24px, 32px, 40px, 64px and 136px.
- The layout changes at 426px, 480px, 550px, 768px, 1024px and 1440px.

## Elevation & Depth

The design is flat: no drop shadows. Areas are separated by hairlines in #dddee1.

## Shapes

- Buttons: fully rounded.
- Radii on the page: 3px, 20px and full.

## Motion

Links and buttons change state in `150ms cubic-bezier(0.4, 0, 0, 1)`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #1868db, text #ffffff, fully rounded, 48px high, 20px weight 400; on hover background #123263.
- **Second button:** no background, text #101214, fully rounded, 48px high, border 2px solid #101214, 20px weight 400.
- **Navigation bar:** 68px high, background #ffffff, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #1868db for the main action on a screen.
- Do use the accents (#4c6b1f, #c75300, #d3f1a7, #1558bc and #803fa5) in small areas only.
- Do keep headlines at weight 500, not bolder.
- Do tighten large headlines (-0.02em); leave running text at normal spacing.
- Don't add drop shadows.
- Do make buttons fully rounded.
