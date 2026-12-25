---
version: alpha
name: "Evernote"
description: "Design system of evernote.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#f9f6f2"
  surface: "#f4eee5"
  text: "#141414"
  muted: "#4e4d4c"
  border: "#a1a1a1"
  primary: "#141414"
  on-primary: "#ffffff"
  link: "#000000"
  accent-1: "#94e130"
  dark:
    background: "#141414"
    surface: "#262626"
    inverse: "#ffffff"
    text: "#ffffff"
    border: "#434343"
    primary: "#94e130"
    on-primary: "#141414"
typography:
  display:
    fontFamily: Figtree
    fontSize: 72px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: -0.05em
  h2:
    fontFamily: Figtree
    fontSize: 50px
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: -0.05em
  h3:
    fontFamily: Figtree
    fontSize: 40px
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: -0.03em
  body:
    fontFamily: Figtree
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0.01em
  small:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.3
  nav:
    fontFamily: Figtree
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.5
  button:
    fontFamily: Figtree
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.3
  phone:
    display:
      fontFamily: Figtree
      fontSize: 36px
      fontWeight: 600
      lineHeight: 1
    h2:
      fontFamily: Figtree
      fontSize: 32px
      fontWeight: 600
      lineHeight: 1.1
    h3:
      fontFamily: Figtree
      fontSize: 28px
      fontWeight: 600
      lineHeight: 1.1
    body:
      fontFamily: Figtree
      fontSize: 16px
      fontWeight: 400
      lineHeight: 1.6
rounded:
  sm: 5px
  md: 10px
  lg: 16px
  full: 9999px
spacing:
  2xs: 4px
  xs: 8px
  sm: 10px
  md: 16px
  lg: 20px
  xl: 28px
  2xl: 40px
  3xl: 80px
  gutter: 20px
motion:
  state-change:
    duration: 200ms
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
    height: 81px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    height: 59px
    padding: 16px 40px
  button-primary-hover:
    backgroundColor: "#00a82d"
  button-secondary:
    textColor: "{colors.text}"
    rounded: "{rounded.sm}"
    height: 46px
    padding: 10px 28px
  card:
    backgroundColor: "#ffffff"
    rounded: "{rounded.md}"
    padding: 32px
  panel:
    backgroundColor: "{colors.surface}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
  highlight-1:
    backgroundColor: "{colors.accent-1}"
  page-dark:
    backgroundColor: "{colors.dark.background}"
    textColor: "{colors.dark.text}"
  panel-dark:
    backgroundColor: "{colors.dark.surface}"
  button-primary-dark:
    backgroundColor: "{colors.dark.primary}"
    textColor: "{colors.dark.on-primary}"
  divider-dark:
    backgroundColor: "{colors.dark.border}"
  inverse-section-dark:
    backgroundColor: "{colors.dark.inverse}"
---

# Evernote

## Overview

Evernote has a light interface: near-black (#141414) text on warm off-white (#f9f6f2). Actions are near-black (#141414), so color comes from pictures and small accents. Everything is set in Figtree. There is a dark theme too in the style sheet, shown with a "dark" class.

Measured with StyleGrab on https://evernote.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#f9f6f2):** warm off-white, the page itself, about 53 % of the page. The site calls it `--color-bg-primary`.
- **Surface (#f4eee5):** warm very light gray, panels and cards that sit on the page, about 36 % of the page. The site calls it `--color-bg-secondary`.
- **Text (#141414):** near-black, headlines and running text. The site calls it `--color-text-primary`.
- **Muted (#4e4d4c):** dark gray, secondary text, captions and labels. The site calls it `--color-text-tertiary`.
- **Border (#a1a1a1):** gray, hairlines between areas. The site calls it `--color-stroke-buttons`.
- **Primary (#141414):** near-black, the main button and other actions; text on it is #ffffff. The site calls it `--color-text-primary`.
- **Link (#000000):** black, links in running text.
- **Accent 1 (#94e130):** vivid lime green, an accent for highlights and illustrations.

### Dark theme

- **Background (#141414):** near-black.
- **Surface (#262626):** near-black.
- **Inverse (#ffffff):** white.
- **Text (#ffffff):** white.
- **Border (#434343):** dark gray.
- **Primary (#94e130):** vivid lime green.

## Typography

- **Figtree** for headings, body text and navigation, weights 300, 400, 500 and 600. It is free on Google Fonts.
- **Inter** for small parts of the page, weight 400. It is free on Google Fonts.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Figtree | 72px | 600 | 1 | -0.05em | 36px |
| Section headline | Figtree | 50px | 600 | 1.1 | -0.05em | 32px |
| Card headline | Figtree | 40px | 600 | 1.1 | -0.03em | 28px |
| Running text | Figtree | 18px | 400 | 1.6 | 0.01em | 16px |
| Small text | Inter | 16px | 400 | 1.3 | 0 | same |
| Navigation | Figtree | 16px | 500 | 1.5 | 0 | same |
| Buttons | Figtree | 20px | 600 | 1.3 | 0 | same |

## Layout

- Side margin 20px.
- Sections have 80px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 4px, 8px, 10px, 12px, 16px, 20px, 24px, 28px, 32px, 40px and 80px.
- The layout changes at 426px, 480px, 550px, 768px, 1024px and 1280px.

## Elevation & Depth

The design is flat: no drop shadows. Areas are separated by hairlines in #a1a1a1.

## Shapes

- Buttons: 5px radius.
- Cards: 10px radius.
- Radii on the page: 5px, 10px, 16px and full.

## Motion

Links and buttons change state in `200ms cubic-bezier(0.4, 0, 0.2, 1)`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #141414, text #ffffff, 5px radius, 59px high, 20px weight 600; on hover background #00a82d.
- **Second button:** no background, text #141414, 5px radius, 46px high, border 1px solid #a1a1a1, 16px weight 600.
- **Card:** background #ffffff, 10px radius, 32px padding.
- **Navigation bar:** 81px high, background #f9f6f2, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #141414 for the main action on a screen.
- Do use the accents (#94e130) in small areas only.
- Do keep headlines at weight 600, not bolder.
- Do tighten large headlines (-0.05em); leave running text at normal spacing.
- Don't add drop shadows.
- Do round buttons by 5px, not more.
