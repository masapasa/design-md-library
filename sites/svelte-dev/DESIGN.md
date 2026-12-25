---
version: alpha
name: "Svelte"
description: "Design system of svelte.dev, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  text: "#262626"
  heading: "#141414"
  muted: "#666666"
  primary: "#d43008"
  on-primary: "#ffffff"
  dark:
    background: "#1c1e22"
    surface: "#23272f"
    text: "#cacbce"
    heading: "#e5e5e6"
    muted: "#a1a4aa"
    primary: "#f96743"
    on-primary: "#111111"
typography:
  display:
    fontFamily: DM Serif Display
    fontSize: 54px
    fontWeight: 500
    lineHeight: 1.2
  h2:
    fontFamily: DM Serif Display
    fontSize: 54px
    fontWeight: 500
    lineHeight: 1.2
  body:
    fontFamily: Georgia
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: Fira Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  nav:
    fontFamily: Fira Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  code:
    fontFamily: Fira Sans
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.7
  phone:
    display:
      fontFamily: DM Serif Display
      fontSize: 36px
      fontWeight: 500
      lineHeight: 1.2
    h2:
      fontFamily: DM Serif Display
      fontSize: 30px
      fontWeight: 500
      lineHeight: 1.2
rounded:
  md: 4px
  full: 9999px
spacing:
  xs: 5px
  sm: 7px
  md: 10px
  lg: 14px
  xl: 40px
  2xl: 100px
  gutter: 48px
motion:
  state-change:
    duration: 200ms
    timingFunction: ease
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
  heading:
    textColor: "{colors.heading}"
    typography: "{typography.h2}"
  caption:
    textColor: "{colors.muted}"
    typography: "{typography.small}"
  navigation:
    backgroundColor: "{colors.background}"
    height: 60px
    typography: "{typography.nav}"
  input:
    backgroundColor: "#f2f2f2"
    textColor: "#000000"
    rounded: "{rounded.full}"
    height: 34px
    padding: 0 28px
  page-dark:
    backgroundColor: "{colors.dark.background}"
    textColor: "{colors.dark.text}"
  panel-dark:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.muted}"
  button-primary-dark:
    backgroundColor: "{colors.dark.primary}"
    textColor: "{colors.dark.on-primary}"
  heading-dark:
    textColor: "{colors.dark.heading}"
---

# Svelte

## Overview

Svelte has a light interface: near-black (#262626) text on white (#ffffff), with vivid red-orange (#d43008) for actions. Headlines are set in DM Serif Display, running text in Georgia. There is a dark theme too, which follows the visitor's system setting.

Measured with StyleGrab on https://svelte.dev/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 99 % of the page. The site calls it `--sk-bg-1`.
- **Text (#262626):** near-black, headlines and running text. The site calls it `--sk-fg-2`.
- **Heading (#141414):** near-black, headlines. The site calls it `--sk-fg-1`.
- **Muted (#666666):** dark gray, secondary text, captions and labels. The site calls it `--sk-fg-3`.
- **Primary (#d43008):** vivid red-orange, links and other actions; text on it is #ffffff. The site calls it `--sk-bg-accent`.

### Dark theme

- **Background (#1c1e22):** cool near-black.
- **Surface (#23272f):** cool near-black.
- **Text (#cacbce):** cool light gray.
- **Heading (#e5e5e6):** very light gray.
- **Muted (#a1a4aa):** cool gray.
- **Primary (#f96743):** vivid red-orange.

## Typography

- **Georgia** for body text, weight 400. It is installed on Windows and Apple devices; elsewhere Gelasio, free on Google Fonts, looks similar.
- **Fira Sans** for code and navigation, weight 400. It is free on Google Fonts.
- **DM Serif Display** for headings, weight 500. It is free on Google Fonts.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | DM Serif Display | 54px | 500 | 1.2 | 0 | 36px |
| Section headline | DM Serif Display | 54px | 500 | 1.2 | 0 | 30px |
| Running text | Georgia | 18px | 400 | 1.5 | 0 | same |
| Small text | Fira Sans | 16px | 400 | 1.5 | 0 | same |
| Navigation | Fira Sans | 16px | 400 | 1.5 | 0 | same |
| Code | Fira Sans | 12px | 400 | 1.7 | 0 | same |

## Layout

- Side margin 48px on large screens, 16px on phones.
- Sections have 100px of space above and below.
- Most used distances: 5px, 7px, 8px, 10px, 14px, 40px, 48px and 100px.
- The layout changes at 480px, 720px, 800px, 832px, 1000px and 1600px.

## Elevation & Depth

The design is flat: no drop shadows. Areas are separated by space alone.

## Shapes

- Text fields: fully rounded.
- Radii on the page: 4px and full.

## Motion

Links and buttons change state in `200ms ease`. Honour `prefers-reduced-motion`.

## Components

- **Text field:** background #f2f2f2, fully rounded, 34px high; in focus 2px solid #d43008.
- **Navigation bar:** 60px high, background #ffffff, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #d43008 for the main action on a screen.
- Don't add further colors: the page gets by with the ones above.
- Do keep headlines at weight 500, not bolder.
- Don't add drop shadows.
- Don't copy this one: placeholder in a field (#808080 on #f2f2f2) has a contrast of 3.53 : 1, below the 4.5 : 1 that WCAG AA asks for small text; #6e6e6e would pass.
