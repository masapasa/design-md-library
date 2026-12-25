---
version: alpha
name: "Todoist"
description: "Design system of todoist.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#fefdfc"
  surface: "#f9f7f6"
  text: "#25221e"
  muted: "#6f6d6a"
  border: "#d7d5d4"
  primary: "#e34432"
  on-primary: "#ffffff"
  link: "#0f66ae"
  accent-1: "#297abc"
typography:
  display:
    fontFamily: Graphik
    fontSize: 55px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.01em
  h2:
    fontFamily: Graphik
    fontSize: 38px
    fontWeight: 600
    lineHeight: 1.28
    letterSpacing: -0.005em
  h3:
    fontFamily: Graphik
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.28
  h4:
    fontFamily: Inter
    fontSize: 18.5px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0.01em
  body:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.75
    letterSpacing: 0.005em
  small:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.6
    letterSpacing: 0.01em
  nav:
    fontFamily: Inter
    fontSize: 15.5px
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: 0.01em
  button:
    fontFamily: Inter
    fontSize: 18.5px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0.01em
  phone:
    display:
      fontFamily: Graphik
      fontSize: 37px
      fontWeight: 600
      lineHeight: 1.15
    h2:
      fontFamily: Graphik
      fontSize: 28px
      fontWeight: 600
      lineHeight: 1.28
    h3:
      fontFamily: Graphik
      fontSize: 19px
      fontWeight: 600
      lineHeight: 1.28
    h4:
      fontFamily: Inter
      fontSize: 16.5px
      fontWeight: 600
      lineHeight: 1.4
    body:
      fontFamily: Inter
      fontSize: 17px
      fontWeight: 500
      lineHeight: 1.75
rounded:
  sm: 8px
  md: 9px
  lg: 10px
  xl: 15px
spacing:
  2xs: 4px
  xs: 7px
  sm: 9px
  md: 12px
  lg: 16px
  xl: 24px
  2xl: 32px
  3xl: 48px
  gutter: 24px
motion:
  state-change:
    duration: 150ms
    timingFunction: cubic-bezier(0.2, 0.8, 0.2, 1)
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
    height: 88px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.xl}"
    height: 64px
    padding: 12px 16px
  button-secondary:
    backgroundColor: "#ffffff"
    textColor: "{colors.text}"
    rounded: "{rounded.xl}"
    height: 74px
    padding: 16px 32px
  card:
    backgroundColor: "#ffffff"
    rounded: "{rounded.lg}"
    padding: 24px
  panel:
    backgroundColor: "{colors.surface}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
  highlight-1:
    backgroundColor: "{colors.accent-1}"
---

# Todoist

## Overview

Todoist has a light interface: warm near-black (#25221e) text on off-white (#fefdfc), with vivid red (#e34432) for actions. Headlines are set in Graphik, running text in Inter.

Measured with StyleGrab on https://www.todoist.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#fefdfc):** off-white, the page itself, about 88 % of the page. The site calls it `--composition-background-neutral`.
- **Surface (#f9f7f6):** off-white, panels and cards that sit on the page, about 7 % of the page. The site calls it `--grey-100`.
- **Text (#25221e):** warm near-black, headlines and running text. The site calls it `--osano-info-dialog-foreground-color`.
- **Muted (#6f6d6a):** warm dark gray, secondary text, captions and labels.
- **Border (#d7d5d4):** light gray, hairlines between areas.
- **Primary (#e34432):** vivid red, the main button and other actions; text on it is #ffffff. The site calls it `--brand-600`.
- **Link (#0f66ae):** blue, links in running text. The site calls it `--osano-link-color`.
- **Accent 1 (#297abc):** blue, an accent for highlights and illustrations. The site calls it `--display-onlight-color-blue`.

Largest gradient on the page: `linear-gradient(rgba(0, 0, 0, 0) 0%, oklch(0.983 0.0195 87.51) 20%, oklch(0.983 0.0195 87.51) 80%, rgba(0, 0, 0, 0) 100%)`.

## Typography

- **Inter** for body text and navigation, weights 400, 475, 500, 600 and 700. It is free on Google Fonts.
- **Graphik** for headings, weights 600 and 700. It is sold by Commercial Type. Without a license use Inter, which is free on Google Fonts and looks similar.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Graphik | 55px | 600 | 1.15 | -0.01em | 37px |
| Section headline | Graphik | 38px | 600 | 1.28 | -0.005em | 28px |
| Card headline | Graphik | 22px | 600 | 1.28 | 0 | 19px |
| Small headline | Inter | 18.5px | 600 | 1.4 | 0.01em | 16.5px |
| Running text | Inter | 18px | 500 | 1.75 | 0.005em | 17px |
| Small text | Inter | 16px | 500 | 1.6 | 0.01em | same |
| Navigation | Inter | 15.5px | 500 | 1.35 | 0.01em | same |
| Buttons | Inter | 18.5px | 600 | 1.4 | 0.01em | same |

## Layout

- Side margin 24px.
- Sections have 96px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 4px, 7px, 8px, 9px, 10px, 12px, 14px, 16px, 24px, 32px and 48px.
- The layout changes at 376px, 481px, 768px, 769px, 960px and 1120px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 1px 1px rgba(37, 34, 30, 0.04), 0 1px 4px -1px rgba(37, 34, 30, 0.07)`
- `0 1px 0 rgba(37, 34, 30, 0.04)`

## Shapes

- Buttons: 15px radius.
- Cards: 10px radius.
- Radii on the page: 8px, 9px, 10px and 15px.

## Motion

Links and buttons change state in `150ms cubic-bezier(0.2, 0.8, 0.2, 1)`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #e34432, text #ffffff, 15px radius, 64px high, 18.5px weight 600.
- **Second button:** background #ffffff, text #25221e, 15px radius, 74px high, border 1px solid #d8d7d6, 18.5px weight 600.
- **Card:** background #ffffff, 10px radius, border 1px solid #d8d7d6, 24px padding.
- **Navigation bar:** 88px high, background #fefdfc, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #e34432 for the main action on a screen.
- Do use the accents (#297abc) in small areas only.
- Do keep headlines at weight 600, not bolder.
- Do round buttons by 15px, not more.
- Don't copy this one: main button (#ffffff on #e34432) has a contrast of 4.09 : 1, below the 4.5 : 1 that WCAG AA asks for small text; with #da3b2a as the background it would pass.
