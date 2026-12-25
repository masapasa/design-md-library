---
version: alpha
name: "Notion"
description: "Design system of notion.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#f9f8f7"
  text: "#2c2c2b"
  heading: "#0d0d0d"
  muted: "#5f5e59"
  border: "#f0efed"
  primary: "#000000"
  on-primary: "#ffffff"
  accent-1: "#387dc9"
  accent-2: "#553b69"
  accent-3: "#9a6bb4"
  accent-4: "#2c8b9e"
typography:
  display:
    fontFamily: Die Grotesk
    fontSize: 80px
    fontWeight: 500
    lineHeight: 1
  h2:
    fontFamily: Die Grotesk
    fontSize: 54px
    fontWeight: 500
    lineHeight: 1.04
  h3:
    fontFamily: system-ui
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.25
  h4:
    fontFamily: Die Grotesk
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.5
  body:
    fontFamily: Die Grotesk
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: system-ui
    fontSize: 14px
    fontWeight: 450
    lineHeight: 1.43
  nav:
    fontFamily: Die Grotesk
    fontSize: 14px
    fontWeight: 420
    lineHeight: 1.43
  button:
    fontFamily: Die Grotesk
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.5
  phone:
    display:
      fontFamily: Die Grotesk
      fontSize: 40px
      fontWeight: 500
      lineHeight: 1
    h2:
      fontFamily: Die Grotesk
      fontSize: 26px
      fontWeight: 500
      lineHeight: 1.04
    h3:
      fontFamily: system-ui
      fontSize: 20px
      fontWeight: 700
      lineHeight: 1.25
rounded:
  sm: 4px
  md: 8px
  lg: 12px
  xl: 16px
  full: 9999px
spacing:
  xs: 4px
  sm: 5px
  md: 8px
  lg: 12px
  xl: 16px
  2xl: 24px
  3xl: 160px
  gutter: 87px
motion:
  state-change:
    duration: 200ms
    timingFunction: cubic-bezier(0.42, 0, 1, 1)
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
    height: 64px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 44px
    padding: 6px 23px
  button-secondary:
    backgroundColor: "#f6f5f4"
    textColor: "{colors.primary}"
    rounded: "{rounded.full}"
    height: 44px
    padding: 6px 23px
  card:
    backgroundColor: "#f6f5f4"
    rounded: "{rounded.lg}"
    padding: 32px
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
---

# Notion

## Overview

Notion has a light interface: near-black (#2c2c2b) text on white (#ffffff). Actions are black (#000000), so color comes from pictures and small accents. Everything is set in Die Grotesk.

Measured with StyleGrab on https://www.notion.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 85 % of the page. The site calls it `--tatami-color-white`.
- **Surface (#f9f8f7):** off-white, panels and cards that sit on the page, about 14 % of the page.
- **Text (#2c2c2b):** near-black, headlines and running text.
- **Heading (#0d0d0d):** near-black, headlines.
- **Muted (#5f5e59):** warm dark gray, secondary text, captions and labels.
- **Border (#f0efed):** very light gray, hairlines between areas.
- **Primary (#000000):** black, the main button and other actions; text on it is #ffffff. The site calls it `--tatami-color-black`.
- **Accent 1 (#387dc9):** blue, an accent for highlights and illustrations.
- **Accent 2 (#553b69):** purple, an accent for highlights and illustrations.
- **Accent 3 (#9a6bb4):** magenta, an accent for highlights and illustrations.
- **Accent 4 (#2c8b9e):** cyan, an accent for highlights and illustrations.

Largest gradient on the page: `linear-gradient(rgba(255, 255, 255, 0.24), rgba(255, 255, 255, 0.11))`.

## Typography

- **System UI** for small parts of the page, weights 420, 450, 550 and 650. The visitor's own system font.
- **Die Grotesk** for headings, body text and navigation, weights 400, 420 and 500. It is sold by Klim Type Foundry. Without a license use Inter, which is free on Google Fonts and looks similar.
- **IA Writer Mono** for small parts of the page, weight 400. Check its license before you use it.
- **Termoli** for small parts of the page, weight 460. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Die Grotesk | 80px | 500 | 1 | 0 | 40px |
| Section headline | Die Grotesk | 54px | 500 | 1.04 | 0 | 26px |
| Card headline | System UI | 32px | 700 | 1.25 | 0 | 20px |
| Small headline | Die Grotesk | 16px | 500 | 1.5 | 0 | same |
| Running text | Die Grotesk | 16px | 400 | 1.5 | 0 | same |
| Small text | System UI | 14px | 450 | 1.43 | 0 | same |
| Navigation | Die Grotesk | 14px | 420 | 1.43 | 0 | same |
| Buttons | Die Grotesk | 16px | 500 | 1.5 | 0 | same |

## Layout

- Side margin 87px on large screens, 16px on phones.
- Sections have 160px of space above and below.
- Most used distances: 2px, 3px, 4px, 5px, 6px, 8px, 9px, 12px, 13px, 16px and 24px.
- The layout changes at 600px, 768px, 840px, 1080px, 1280px and 1440px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 0.8px 2.925px rgba(0, 0, 0, 0.02), 0 2.025px 7.847px rgba(0, 0, 0, 0.03), 0 4px 18px rgba(0, 0, 0, 0.04)`
- `0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 2px 6px -2px rgba(0, 0, 0, 0.05)`
- `0 0.7px 1.462px rgba(0, 0, 0, 0.02), 0 3px 9px rgba(0, 0, 0, 0.03)`

## Shapes

- Buttons: fully rounded.
- Cards: 12px radius.
- Radii on the page: 4px, 8px, 12px, 16px and full.

## Motion

Links and buttons change state in `200ms cubic-bezier(0.42, 0, 1, 1)`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #000000, text #ffffff, fully rounded, 44px high, 16px weight 500.
- **Second button:** background #f6f5f4, text #000000, fully rounded, 44px high, 16px weight 500.
- **Card:** background #f6f5f4, 12px radius, shadow `0 0.8px 2.925px rgba(0, 0, 0, 0.02), 0 2.025px 7.847px rgba(0, 0, 0, 0.03), 0 4px 18px rgba(0, 0, 0, 0.04)`, 32px padding.
- **Navigation bar:** 64px high, background #ffffff, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #000000 for the main action on a screen.
- Do use the accents (#387dc9, #553b69, #9a6bb4 and #2c8b9e) in small areas only.
- Do keep headlines at weight 500, not bolder.
- Do make buttons fully rounded.
