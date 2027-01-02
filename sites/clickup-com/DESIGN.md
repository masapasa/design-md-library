---
version: alpha
name: "ClickUp"
description: "Design system of clickup.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#f8f9fa"
  inverse: "#000000"
  text: "#202020"
  muted: "#646464"
  border: "#e8e8e8"
  primary: "#202020"
  on-primary: "#ffffff"
  link: "#0091ff"
  accent-1: "#6ee7b7"
  accent-2: "#1ed760"
  accent-3: "#8c1515"
  accent-4: "#7f187f"
  accent-5: "#6647f0"
typography:
  display:
    fontFamily: Plus Jakarta Sans
    fontSize: 60px
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: -0.035em
  h2:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: 650
    lineHeight: 1.25
    letterSpacing: -0.035em
  h3:
    fontFamily: Plus Jakarta Sans
    fontSize: 26px
    fontWeight: 650
    lineHeight: 1.25
    letterSpacing: -0.035em
  h4:
    fontFamily: Sometype Mono
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.25
  body:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.43
    letterSpacing: -0.011em
  small:
    fontFamily: SF Pro
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.5
  nav:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.43
    letterSpacing: -0.011em
  button:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 650
    lineHeight: 1.33
    letterSpacing: -0.02em
  phone:
    display:
      fontFamily: Plus Jakarta Sans
      fontSize: 34px
      fontWeight: 700
      lineHeight: 1.1
    h2:
      fontFamily: Plus Jakarta Sans
      fontSize: 34px
      fontWeight: 650
      lineHeight: 1.25
    h3:
      fontFamily: Plus Jakarta Sans
      fontSize: 15.2px
      fontWeight: 650
      lineHeight: 1.25
rounded:
  xs: 7px
  sm: 8px
  md: 12px
  lg: 15px
  xl: 16px
  full: 9999px
spacing:
  xs: 4px
  sm: 6px
  md: 8px
  lg: 10px
  xl: 14px
  2xl: 20px
  3xl: 80px
  gutter: 20px
  container: 1120px
motion:
  state-change:
    duration: 200ms
    timingFunction: ease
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
    height: 60px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.lg}"
    height: 52px
    padding: 14px 20px
  button-secondary:
    backgroundColor: "#f0f0f0"
    textColor: "{colors.text}"
    rounded: "{rounded.lg}"
    height: 52px
    padding: 14px 20px
  card:
    backgroundColor: "{colors.background}"
    rounded: "{rounded.md}"
    padding: 12px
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
  highlight-5:
    backgroundColor: "{colors.accent-5}"
---

# ClickUp

## Overview

ClickUp has a light interface: near-black (#202020) text on white (#ffffff). Actions are near-black (#202020), so color comes from pictures and small accents. Headlines are set in Plus Jakarta Sans, running text in Inter.

Measured with StyleGrab on https://clickup.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 73 % of the page. The site calls it `--color-motion-white`.
- **Surface (#f8f9fa):** off-white, panels and cards that sit on the page, about 4 % of the page. The site calls it `--MarketoForm-Surface`.
- **Inverse (#000000):** black, sections that switch to the opposite tone, about 21 % of the page. The site calls it `--color-motion-black`.
- **Text (#202020):** near-black, headlines and running text. The site calls it `--Core-Text-Main`.
- **Muted (#646464):** dark gray, secondary text, captions and labels. The site calls it `--Core-Text-Secondary`.
- **Border (#e8e8e8):** very light gray, hairlines between areas. The site calls it `--Core-Border-Default`.
- **Primary (#202020):** near-black, the main button and other actions; text on it is #ffffff. The site calls it `--Core-Button-Primary`.
- **Link (#0091ff):** vivid blue, links in running text. The site calls it `--Core-Accents-Blue`.
- **Accent 1 (#6ee7b7):** green, an accent for highlights and illustrations.
- **Accent 2 (#1ed760):** vivid green, an accent for highlights and illustrations.
- **Accent 3 (#8c1515):** red, an accent for highlights and illustrations.
- **Accent 4 (#7f187f):** vivid magenta, an accent for highlights and illustrations.
- **Accent 5 (#6647f0):** vivid indigo, an accent for highlights and illustrations. The site calls it `--Core-Accents-Purple`.

Largest gradient on the page: `linear-gradient(rgba(246, 233, 232, 0), rgba(255, 91, 54, 0.23))`.

## Typography

- **Inter** for body text and navigation, weights 400, 500, 600, 650 and 700. It is free on Google Fonts.
- **Plus Jakarta Sans** for headings, weights 400, 500, 650 and 700. It is free on Google Fonts.
- **SF Pro** for small parts of the page, weights 500 and 590. It is installed on Apple devices; elsewhere Inter, free on Google Fonts, looks similar.
- **Sometype Mono** for small parts of the page, weights 400 and 500. It is free on Google Fonts.
- **System UI** for small parts of the page, weights 400, 500, 600 and 700. The visitor's own system font.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Plus Jakarta Sans | 60px | 700 | 1.1 | -0.035em | 34px |
| Section headline | Plus Jakarta Sans | 48px | 650 | 1.25 | -0.035em | 34px |
| Card headline | Plus Jakarta Sans | 26px | 650 | 1.25 | -0.035em | 15.2px |
| Small headline | Sometype Mono | 16px | 500 | 1.25 | 0 | same |
| Running text | Inter | 14px | 500 | 1.43 | -0.011em | same |
| Small text | SF Pro | 12px | 500 | 1.5 | 0 | same |
| Navigation | Inter | 14px | 500 | 1.43 | -0.011em | same |
| Buttons | Inter | 18px | 650 | 1.33 | -0.02em | same |

## Layout

- Content is at most 1120px wide and centered.
- Side margin 20px.
- Sections have 80px of space above and below.
- Most used distances: 2px, 3px, 4px, 6px, 8px, 10px, 12px, 14px, 16px, 20px and 24px.
- The layout changes at 500px, 600px, 900px, 901px, 1000px and 1200px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 0 1px rgba(0, 0, 0, 0.27), 0 1px 2px rgba(0, 0, 0, 0.05)`
- `-34px -13px 37px rgba(0, 0, 0, 0.17), -9px -3px 20px rgba(0, 0, 0, 0.2)`
- `0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)`

## Shapes

- Buttons: 15px radius.
- Cards: 12px radius.
- Radii on the page: 7px, 8px, 12px, 15px, 16px and full.

## Motion

Links and buttons change state in `200ms ease`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #202020, text #ffffff, 15px radius, 52px high, 18px weight 650.
- **Second button:** background #f0f0f0, text #202020, 15px radius, 52px high, 18px weight 650.
- **Card:** background #ffffff, 12px radius, shadow `0 0 1px rgba(0, 0, 0, 0.27), 0 1px 2px rgba(0, 0, 0, 0.05)`, 12px padding.
- **Navigation bar:** 60px high, background #ffffff, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #202020 for the main action on a screen.
- Do use the accents (#6ee7b7, #1ed760, #8c1515, #7f187f and #6647f0) in small areas only.
- Do keep headlines heavy (weight 700).
- Do tighten large headlines (-0.035em); leave running text at normal spacing.
- Do round buttons by 15px, not more.
- Don't copy this one: links on the page (#0091ff on #ffffff) has a contrast of 3.23 : 1, below the 4.5 : 1 that WCAG AA asks for small text; #0778d3 would pass.
