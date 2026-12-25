---
version: alpha
name: "Coursera"
description: "Design system of coursera.org, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#f0f6ff"
  inverse: "#0d0f12"
  text: "#0d0f12"
  muted: "#48546e"
  border: "#c1cbdb"
  primary: "#0056d2"
  on-primary: "#ffffff"
  accent-1: "#002457"
  accent-2: "#1e6a16"
  accent-3: "#841525"
  accent-4: "#8e4209"
  dark:
    background: "#000000"
    inverse: "#ffffff"
    text: "#f2f5fa"
    heading: "#ffffff"
    muted: "#8495b0"
    border: "#31394a"
    primary: "#87b8ff"
    on-primary: "#000000"
typography:
  display:
    fontFamily: Source Sans 3
    fontSize: 28px
    fontWeight: 600
    lineHeight: 1.14
    letterSpacing: -0.01em
  h2:
    fontFamily: Source Sans 3
    fontSize: 28px
    fontWeight: 600
    lineHeight: 1.14
    letterSpacing: -0.01em
  h3:
    fontFamily: Source Sans 3
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.003em
  h4:
    fontFamily: Source Sans 3
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: -0.003em
  body:
    fontFamily: Source Sans 3
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: Source Sans 3
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.43
  nav:
    fontFamily: Source Sans 3
    fontSize: 16px
    fontWeight: 400
    lineHeight: 2.5
  button:
    fontFamily: Source Sans 3
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.43
    letterSpacing: 0.01em
  phone:
    display:
      fontFamily: Source Sans 3
      fontSize: 20px
      fontWeight: 600
      lineHeight: 1.14
rounded:
  sm: 4px
  md: 8px
  lg: 10px
  xl: 16px
  full: 9999px
spacing:
  xs: 4px
  sm: 6px
  md: 8px
  lg: 10px
  xl: 14px
  2xl: 48px
  gutter: 16px
  container: 1313px
motion:
  state-change:
    duration: 300ms
    timingFunction: cubic-bezier(0, 0, 0.5, 1)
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
    height: 105px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    height: 36px
    padding: 8px 16px
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.full}"
    height: 38px
    padding: 8px 12px
  card:
    backgroundColor: "{colors.background}"
    rounded: "{rounded.md}"
    padding: 8px
  input:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    rounded: "{rounded.full}"
    height: 44px
    padding: 0 12px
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
  highlight-3:
    backgroundColor: "{colors.accent-3}"
  highlight-4:
    backgroundColor: "{colors.accent-4}"
  page-dark:
    backgroundColor: "{colors.dark.background}"
    textColor: "{colors.dark.text}"
  panel-dark:
    textColor: "{colors.dark.muted}"
  button-primary-dark:
    backgroundColor: "{colors.dark.primary}"
    textColor: "{colors.dark.on-primary}"
  divider-dark:
    backgroundColor: "{colors.dark.border}"
  heading-dark:
    textColor: "{colors.dark.heading}"
  inverse-section-dark:
    backgroundColor: "{colors.dark.inverse}"
---

# Coursera

## Overview

Coursera has a light interface: cool near-black (#0d0f12) text on white (#ffffff), with vivid blue (#0056d2) for actions. Everything is set in Source Sans 3. There is a dark theme too in the style sheet, shown with a "dark" class.

Measured with StyleGrab on https://www.coursera.org/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 61 % of the page.
- **Surface (#f0f6ff):** cool off-white, panels and cards that sit on the page, about 25 % of the page.
- **Inverse (#0d0f12):** cool near-black, sections that switch to the opposite tone, about 3 % of the page.
- **Text (#0d0f12):** cool near-black, headlines and running text.
- **Muted (#48546e):** muted blue, secondary text, captions and labels.
- **Border (#c1cbdb):** cool light gray, hairlines between areas.
- **Primary (#0056d2):** vivid blue, the main button and other actions; text on it is #ffffff.
- **Accent 1 (#002457):** navy, an accent for highlights and illustrations.
- **Accent 2 (#1e6a16):** green, an accent for highlights and illustrations.
- **Accent 3 (#841525):** deep red, an accent for highlights and illustrations.
- **Accent 4 (#8e4209):** brown, an accent for highlights and illustrations.

### Dark theme

- **Background (#000000):** black.
- **Inverse (#ffffff):** white.
- **Text (#f2f5fa):** cool very light gray.
- **Heading (#ffffff):** white.
- **Muted (#8495b0):** muted blue.
- **Border (#31394a):** cool near-black.
- **Primary (#87b8ff):** blue.

Largest gradient on the page: `linear-gradient(86deg, rgb(0, 96, 235) 3.56%, rgb(135, 184, 255) 40.71%, rgb(126, 216, 116) 96.44%)`.

## Typography

- **Source Sans 3** for headings, body text and navigation, weights 400 and 600. It is free on Google Fonts.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Source Sans 3 | 28px | 600 | 1.14 | -0.01em | 20px |
| Section headline | Source Sans 3 | 28px | 600 | 1.14 | -0.01em | same |
| Card headline | Source Sans 3 | 20px | 600 | 1.2 | -0.003em | same |
| Small headline | Source Sans 3 | 16px | 600 | 1.25 | -0.003em | same |
| Running text | Source Sans 3 | 16px | 400 | 1.5 | 0 | same |
| Small text | Source Sans 3 | 14px | 400 | 1.43 | 0 | same |
| Navigation | Source Sans 3 | 16px | 400 | 2.5 | 0 | same |
| Buttons | Source Sans 3 | 14px | 600 | 1.43 | 0.01em | same |

## Layout

- Content is at most 1313px wide and centered.
- Side margin 16px.
- Sections have 32px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 2px, 3px, 4px, 6px, 8px, 10px, 12px, 14px, 16px and 48px.
- The layout changes at 426px, 550px, 600px, 1024px, 1440px and 1920px.

## Elevation & Depth

The design is flat: no drop shadows. Areas are separated by hairlines in #c1cbdb.

## Shapes

- Buttons: 8px radius.
- Cards: 8px radius.
- Text fields: fully rounded.
- Radii on the page: 4px, 8px, 10px, 16px and full.

## Motion

Links and buttons change state in `300ms cubic-bezier(0, 0, 0.5, 1)`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #0056d2, text #ffffff, 8px radius, 36px high, border 1px solid #0056d2, 14px weight 600.
- **Second button:** background #f0f6ff, text #0d0f12, fully rounded, 38px high, border 1px solid #f0f6ff, 14px weight 400.
- **Card:** background #ffffff, 8px radius, 8px padding.
- **Text field:** background #ffffff, fully rounded, 44px high, border 1px solid #e9eef7.
- **Navigation bar:** 105px high, background #ffffff, stays at the top while scrolling, bottom line 1px solid #c1cbdb.

## Do's and Don'ts

- Do keep #0056d2 for the main action on a screen.
- Do use the accents (#002457, #1e6a16, #841525 and #8e4209) in small areas only.
- Do keep headlines at weight 600, not bolder.
- Don't add drop shadows.
- Do round buttons by 8px, not more.
