---
version: alpha
name: "Trello"
description: "Design system of trello.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#f4f5f7"
  inverse: "#172b4d"
  text: "#091e42"
  border: "#dfe1e6"
  primary: "#0065ff"
  on-primary: "#ffffff"
  link: "#0052cc"
  accent-1: "#0747a6"
typography:
  display:
    fontFamily: Charlie Display
    fontSize: 48px
    fontWeight: 500
    lineHeight: 1.25
  h2:
    fontFamily: Charlie Display
    fontSize: 36px
    fontWeight: 700
    lineHeight: 1.33
  h3:
    fontFamily: Charlie Display
    fontSize: 24px
    fontWeight: 500
    lineHeight: 1.33
  h4:
    fontFamily: Charlie Display
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.2
  body:
    fontFamily: Charlie Text
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: Charlie Text
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  nav:
    fontFamily: Charlie Text
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  button:
    fontFamily: Charlie Text
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  phone:
    display:
      fontFamily: Charlie Display
      fontSize: 32px
      fontWeight: 500
      lineHeight: 1.25
rounded:
  sm: 4.8px
  md: 8px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 11px
  lg: 16px
  xl: 20px
  2xl: 32px
  3xl: 40px
  gutter: 16px
motion:
  state-change:
    duration: 250ms
    timingFunction: ease-out
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
  link:
    textColor: "{colors.link}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    height: 50px
    padding: 11px 16px
  button-primary-hover:
    backgroundColor: "{colors.accent-1}"
  button-secondary:
    textColor: "{colors.link}"
    rounded: "{rounded.sm}"
    height: 50px
    padding: 11px 16px
  card:
    backgroundColor: "#fafbfc"
    rounded: "{rounded.md}"
    padding: 24px
  input:
    backgroundColor: "{colors.background}"
    textColor: "#000000"
    rounded: "{rounded.sm}"
    height: 50px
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
---

# Trello

## Overview

Trello has a light interface: navy (#091e42) text on white (#ffffff), with vivid blue (#0065ff) for actions. Headlines are set in Charlie Display, running text in Charlie Text.

Measured with StyleGrab on https://trello.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 45 % of the page.
- **Surface (#f4f5f7):** very light gray, panels and cards that sit on the page, about 27 % of the page.
- **Inverse (#172b4d):** navy, sections that switch to the opposite tone, about 6 % of the page.
- **Text (#091e42):** navy, headlines and running text.
- **Border (#dfe1e6):** cool very light gray, hairlines between areas.
- **Primary (#0065ff):** vivid blue, the main button and other actions; text on it is #ffffff.
- **Link (#0052cc):** vivid blue, links in running text.
- **Accent 1 (#0747a6):** blue, an accent for highlights and illustrations.

## Typography

- **Charlie Text** for body text and navigation, weight 400. Check its license before you use it.
- **Charlie Display** for headings, weights 500 and 700. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Charlie Display | 48px | 500 | 1.25 | 0 | 32px |
| Section headline | Charlie Display | 36px | 700 | 1.33 | 0 | same |
| Card headline | Charlie Display | 24px | 500 | 1.33 | 0 | same |
| Small headline | Charlie Display | 20px | 500 | 1.2 | 0 | same |
| Running text | Charlie Text | 20px | 400 | 1.5 | 0 | same |
| Small text | Charlie Text | 16px | 400 | 1.5 | 0 | same |
| Navigation | Charlie Text | 16px | 400 | 1.5 | 0 | same |
| Buttons | Charlie Text | 16px | 400 | 1.5 | 0 | same |

## Layout

- Side margin 16px.
- Distances follow a 8px grid.
- Most used distances: 4px, 8px, 11px, 12px, 13px, 16px, 20px, 24px, 32px, 40px and 48px.
- The layout changes at 426px, 576px, 768px, 992px, 1024px and 1200px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 8px 16px rgba(9, 30, 66, 0.15)`
- `0 3px 5px rgba(9, 30, 66, 0.2), 0 0 1px rgba(9, 30, 66, 0.31)`

## Shapes

- Buttons: 4.8px radius.
- Cards: 8px radius.
- Text fields: 4.8px radius.
- Radii on the page: 4.8px, 8px and full.

## Motion

Links and buttons change state in `250ms ease-out`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #0065ff, text #ffffff, 4.8px radius, 50px high, border 1px solid #0065ff, 16px weight 400; on hover background #0747a6 and border 1px solid #0747a6.
- **Second button:** no background, text #0052cc, 4.8px radius, 50px high, border 1px solid #0065ff, 16px weight 400.
- **Card:** background #fafbfc, 8px radius, 24px padding.
- **Text field:** background #ffffff, 4.8px radius, 50px high, border 1px solid #dfe1e6; in focus 2px solid #091e42.

## Do's and Don'ts

- Do keep #0065ff for the main action on a screen.
- Do use the accents (#0747a6) in small areas only.
- Do keep headlines at weight 500, not bolder.
- Do round buttons by 4.8px, not more.
- Don't copy this one: placeholder in a field (#97a0af on #ffffff) has a contrast of 2.64 : 1, below the 4.5 : 1 that WCAG AA asks for small text; #6f7786 would pass.
