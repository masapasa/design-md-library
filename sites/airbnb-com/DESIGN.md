---
version: alpha
name: "Airbnb"
description: "Design system of airbnb.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#f8f8f8"
  inverse: "#282828"
  text: "#222222"
  muted: "#6c6c6c"
  border: "#dddddd"
  primary: "#da1249"
  on-primary: "#ffffff"
typography:
  display:
    fontFamily: Airbnb Cereal
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.009em
  h2:
    fontFamily: Airbnb Cereal
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.009em
  h3:
    fontFamily: Airbnb Cereal
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.33
    letterSpacing: -0.01em
  body:
    fontFamily: Airbnb Cereal
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.23
  small:
    fontFamily: Airbnb Cereal
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.33
  nav:
    fontFamily: Airbnb Cereal
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.29
  phone:
    display:
      fontFamily: Airbnb Cereal
      fontSize: 18px
      fontWeight: 600
      lineHeight: 1.2
    h2:
      fontFamily: Airbnb Cereal
      fontSize: 18px
      fontWeight: 600
      lineHeight: 1.2
    h3:
      fontFamily: Airbnb Cereal
      fontSize: 14px
      fontWeight: 600
      lineHeight: 1.33
rounded:
  sm: 20px
  md: 32px
  full: 9999px
spacing:
  xs: 4px
  sm: 6px
  md: 8px
  lg: 10px
motion:
  state-change:
    duration: 250ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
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
    height: 96px
    typography: "{typography.nav}"
  card:
    backgroundColor: "{colors.border}"
    rounded: "{rounded.sm}"
    padding: 12px
  panel:
    backgroundColor: "{colors.surface}"
  inverse-section:
    backgroundColor: "{colors.inverse}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
---

# Airbnb

## Overview

Airbnb has a light interface: near-black (#222222) text on white (#ffffff), with vivid red (#da1249) for actions. Everything is set in Airbnb Cereal.

Measured with StyleGrab on https://www.airbnb.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 89 % of the page. The site calls it `--palette-white`.
- **Surface (#f8f8f8):** off-white, panels and cards that sit on the page, about 4 % of the page.
- **Inverse (#282828):** near-black, sections that switch to the opposite tone, about 6 % of the page.
- **Text (#222222):** near-black, headlines and running text. The site calls it `--palette-text-primary`.
- **Muted (#6c6c6c):** dark gray, secondary text, captions and labels. The site calls it `--palette-icon-secondary`.
- **Border (#dddddd):** light gray, hairlines between areas. The site calls it `--palette-border-tertiary`.
- **Primary (#da1249):** vivid red, icon buttons and other actions; text on it is #ffffff. The site calls it `--palette-border-brand`.

Largest gradient on the page: `linear-gradient(in srgb, rgb(255, 255, 255) 39.9%, color(srgb 0.972471 0.972471 0.972471) 100%)`.

## Typography

- **Airbnb Cereal** for headings, body text and navigation, weights 400, 500, 600 and 700. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Airbnb Cereal | 20px | 600 | 1.2 | -0.009em | 18px |
| Section headline | Airbnb Cereal | 20px | 600 | 1.2 | -0.009em | 18px |
| Card headline | Airbnb Cereal | 18px | 600 | 1.33 | -0.01em | 14px |
| Running text | Airbnb Cereal | 13px | 500 | 1.23 | 0 | same |
| Small text | Airbnb Cereal | 12px | 400 | 1.33 | 0 | same |
| Navigation | Airbnb Cereal | 14px | 500 | 1.29 | 0 | same |

## Layout

- Most used distances: 2px, 3px, 4px, 6px, 8px, 10px and 12px.
- The layout changes at 375px, 431px, 550px, 551px, 744px and 950px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 0 0 1px rgba(0, 0, 0, 0.02), 0 2px 6px rgba(0, 0, 0, 0.04), 0 4px 8px rgba(0, 0, 0, 0.1)`
- `0 0 0 1px rgba(0, 0, 0, 0.02), 0 8px 24px rgba(0, 0, 0, 0.1)`
- `0 -6px 15px rgba(0, 0, 0, 0.5), 0 4px 4px rgba(0, 0, 0, 0.08), 0 12px 15px rgba(0, 0, 0, 0.18)`

## Shapes

- Cards: 20px radius.
- Radii on the page: 20px, 32px and full.

## Motion

Links and buttons change state in `250ms cubic-bezier(0.2, 0, 0, 1)`. Honour `prefers-reduced-motion`.

## Components

- **Card:** background #dddddd, 20px radius, 12px padding.
- **Navigation bar:** 96px high, background #ffffff, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #da1249 for the main action on a screen.
- Don't add further colors: the page gets by with the ones above.
- Do keep headlines at weight 600, not bolder.
