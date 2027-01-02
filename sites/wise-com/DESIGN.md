---
version: alpha
name: "Wise"
description: "Design system of wise.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#f1f1ee"
  inverse: "#163300"
  text: "#163300"
  muted: "#454745"
  border: "#e2e2e2"
  primary: "#163300"
  on-primary: "#9fe870"
  accent-1: "#9fe870"
  accent-2: "#cf2929"
  accent-3: "#054d28"
typography:
  display:
    fontFamily: Wise Sans
    fontSize: 88.5px
    fontWeight: 800
    lineHeight: 0.88
  h2:
    fontFamily: Wise Sans
    fontSize: 58px
    fontWeight: 800
    lineHeight: 0.94
  h3:
    fontFamily: Inter
    fontSize: 24.5px
    fontWeight: 600
    lineHeight: 1.23
    letterSpacing: -0.015em
  h4:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: -0.005em
  body:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: -0.005em
  small:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.44
    letterSpacing: 0.01em
  nav:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: -0.011em
  button:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: -0.011em
  phone:
    display:
      fontFamily: Wise Sans
      fontSize: 44.9px
      fontWeight: 800
      lineHeight: 0.88
    h2:
      fontFamily: Wise Sans
      fontSize: 40.9px
      fontWeight: 800
      lineHeight: 0.94
    h3:
      fontFamily: Inter
      fontSize: 19.3px
      fontWeight: 600
      lineHeight: 1.23
    h4:
      fontFamily: Inter
      fontSize: 17.3px
      fontWeight: 600
      lineHeight: 1.4
    body:
      fontFamily: Inter
      fontSize: 17.3px
      fontWeight: 400
      lineHeight: 1.4
rounded:
  none: 0px
  sm: 18.8px
  md: 28.2px
  lg: 37.5px
  full: 9999px
spacing:
  2xs: 4px
  xs: 5px
  sm: 8px
  md: 10px
  lg: 14px
  xl: 19px
  2xl: 28px
  3xl: 38px
  container: 1253px
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
  caption:
    textColor: "{colors.muted}"
    typography: "{typography.small}"
  navigation:
    backgroundColor: "{colors.accent-1}"
    height: 76px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 48px
    padding: 12px 16px
  button-primary-hover:
    backgroundColor: "#0d1f00"
    textColor: "#bbef9a"
  button-secondary:
    backgroundColor: "{colors.accent-1}"
    textColor: "{colors.text}"
    rounded: "{rounded.full}"
    height: 48px
    padding: 12px 16px
  card:
    backgroundColor: "{colors.background}"
    rounded: "{rounded.none}"
  input:
    backgroundColor: "{colors.background}"
    textColor: "#0e0f0c"
    rounded: "{rounded.full}"
    height: 72px
    padding: 0 24px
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
---

# Wise

## Overview

Wise has a light interface: deep lime green (#163300) text on white (#ffffff). Actions are deep lime green (#163300), so color comes from pictures and small accents. Headlines are set in Wise Sans, running text in Inter.

Measured with StyleGrab on https://wise.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 55 % of the page. The site calls it `--color-white`.
- **Surface (#f1f1ee):** warm very light gray, panels and cards that sit on the page, about 24 % of the page.
- **Inverse (#163300):** deep lime green, sections that switch to the opposite tone, about 3 % of the page. The site calls it `--color-forest-green`.
- **Text (#163300):** deep lime green, headlines and running text. The site calls it `--color-forest-green`.
- **Muted (#454745):** cool dark gray, secondary text, captions and labels. The site calls it `--color-content-secondary`.
- **Border (#e2e2e2):** very light gray, hairlines between areas.
- **Primary (#163300):** deep lime green, the main button and other actions; text on it is #9fe870. The site calls it `--color-interactive-primary`.
- **Accent 1 (#9fe870):** lime green, an accent for highlights and illustrations. The site calls it `--color-bright-green`.
- **Accent 2 (#cf2929):** vivid red, an accent for highlights and illustrations. The site calls it `--color-content-negative`.
- **Accent 3 (#054d28):** deep green, an accent for highlights and illustrations. The site calls it `--color-sentiment-positive`.

## Typography

- **Inter** for headings, body text and navigation, weights 400 and 600. It is free on Google Fonts.
- **Wise Sans** for headings, weights 400 and 800. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Wise Sans | 88.5px | 800 | 0.88 | 0 | 44.9px |
| Section headline | Wise Sans | 58px | 800 | 0.94 | 0 | 40.9px |
| Card headline | Inter | 24.5px | 600 | 1.23 | -0.015em | 19.3px |
| Small headline | Inter | 20px | 600 | 1.4 | -0.005em | 17.3px |
| Running text | Inter | 20px | 400 | 1.4 | -0.005em | 17.3px |
| Small text | Inter | 18px | 400 | 1.44 | 0.01em | same |
| Navigation | Inter | 16px | 600 | 1.5 | -0.011em | same |
| Buttons | Inter | 16px | 600 | 1.5 | -0.011em | same |

## Layout

- Content is at most 1253px wide and centered.
- Sections have 56px of space above and below.
- Most used distances: 4px, 5px, 8px, 10px, 12px, 14px, 16px, 19px, 28px, 32px and 38px.
- The layout changes at 320px, 600px, 840px, 1160px, 1280px and 1440px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 6px 20px rgba(0, 0, 0, 0.08)`

## Shapes

- Buttons: fully rounded.
- Cards: square.
- Text fields: fully rounded.
- Radii on the page: 18.8px, 28.2px, 37.5px and full.

## Components

- **Main button:** background #163300, text #9fe870, fully rounded, 48px high, 16px weight 600; the page shows it on #9fe870; on hover background #0d1f00 and text #bbef9a.
- **Second button:** background #9fe870, text #163300, fully rounded, 48px high, 16px weight 600.
- **Card:** background #ffffff, square, border 1px solid #e2e2e2.
- **Text field:** background #ffffff, fully rounded, 72px high, border 1px solid #868685.
- **Navigation bar:** 76px high, background #9fe870.

## Do's and Don'ts

- Do keep #163300 for the main action on a screen.
- Do use the accents (#9fe870, #cf2929 and #054d28) in small areas only.
- Do keep headlines heavy (weight 800).
- Do make buttons fully rounded.
