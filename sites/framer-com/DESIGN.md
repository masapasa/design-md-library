---
version: alpha
name: "Framer"
description: "Design system of framer.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#000000"
  text: "#ffffff"
  muted: "#999999"
  border: "#0f0f0f"
  primary: "#ffffff"
  on-primary: "#000000"
  accent-1: "#d67a5c"
  accent-2: "#0099ff"
  accent-3: "#00bb88"
typography:
  display:
    fontFamily: GT Walsheim
    fontSize: 54px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: -0.04em
  h2:
    fontFamily: GT Walsheim
    fontSize: 44px
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: -0.04em
  body:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.35
    letterSpacing: -0.011em
  small:
    fontFamily: Input Mono
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.33
  nav:
    fontFamily: GT Walsheim
    fontSize: 54px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: -0.04em
  button:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: -0.02em
  code:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: -0.001em
  phone:
    display:
      fontFamily: GT Walsheim
      fontSize: 36px
      fontWeight: 500
      lineHeight: 1
    h2:
      fontFamily: GT Walsheim
      fontSize: 28px
      fontWeight: 500
      lineHeight: 1.1
rounded:
  xs: 5px
  sm: 8px
  md: 15px
  lg: 18px
  xl: 20px
  full: 9999px
spacing:
  2xs: 4px
  xs: 5px
  sm: 7px
  md: 10px
  lg: 15px
  xl: 20px
  2xl: 25px
  3xl: 120px
  gutter: 20px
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
    height: 64px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    height: 34px
    padding: 10px 14px
  button-secondary:
    backgroundColor: "#1a1a1a"
    textColor: "{colors.text}"
    rounded: "{rounded.sm}"
    height: 34px
    padding: 10px 14px
  card:
    backgroundColor: "#111111"
    rounded: "{rounded.lg}"
    padding: 30px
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

# Framer

## Overview

Framer has a dark interface: white (#ffffff) text on black (#000000). Actions are white (#ffffff), so color comes from pictures and small accents. Headlines are set in GT Walsheim, running text in Inter.

Measured with StyleGrab on https://www.framer.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#000000):** black, the page itself, about 70 % of the page. The site calls it `--token-08cb9138-e90e-4825-9f55-0aaa0c506cd8`.
- **Text (#ffffff):** white, headlines and running text. The site calls it `--token-04559ace-7e44-4c4d-840f-2a7fa788cfc1`.
- **Muted (#999999):** gray, secondary text, captions and labels. The site calls it `--token-0bbc462f-c085-4179-9156-b00e91445d4f`.
- **Border (#0f0f0f):** near-black, hairlines between areas.
- **Primary (#ffffff):** white, the main button and other actions; text on it is #000000. The site calls it `--token-04559ace-7e44-4c4d-840f-2a7fa788cfc1`.
- **Accent 1 (#d67a5c):** red-orange, an accent for highlights and illustrations.
- **Accent 2 (#0099ff):** vivid blue, an accent for highlights and illustrations. The site calls it `--token-154bc5ce-1968-4967-b0aa-4c77d33ca01f`.
- **Accent 3 (#00bb88):** green, an accent for highlights and illustrations.

Largest gradient on the page: `linear-gradient(90deg, rgba(0, 0, 0, 0) 0%, rgb(0, 0, 0) 96.7656%)`.

## Typography

- **Inter** for headings and body text, weights 400, 450, 500 and 600. It is free on Google Fonts.
- **Input Mono** for small parts of the page, weight 400. Check its license before you use it.
- **GT Walsheim** for headings and navigation, weight 500. It is sold by Grilli Type. Without a license use Poppins, which is free on Google Fonts and looks similar.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | GT Walsheim | 54px | 500 | 1 | -0.04em | 36px |
| Section headline | GT Walsheim | 44px | 500 | 1.1 | -0.04em | 28px |
| Running text | Inter | 18px | 400 | 1.35 | -0.011em | same |
| Small text | Input Mono | 12px | 400 | 1.33 | 0 | same |
| Navigation | GT Walsheim | 54px | 500 | 1 | -0.04em | same |
| Buttons | Inter | 14px | 400 | 1 | -0.02em | same |
| Code | JetBrains Mono | 13px | 400 | 1.3 | -0.001em | same |

## Layout

- Side margin 20px.
- Sections have 120px of space above and below.
- Distances follow a 5px grid.
- Most used distances: 2px, 4px, 5px, 6px, 7px, 8px, 10px, 15px, 20px, 25px and 30px.
- The layout changes at 810px and 1200px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 39.8054px 63.6886px rgba(0, 0, 0, 0.2)`
- `0 37.4068px 59.8509px rgba(0, 0, 0, 0.2)`
- `0 10px 20px rgba(0, 0, 0, 0.05)`

## Shapes

- Buttons: 8px radius.
- Cards: 18px radius.
- Radii on the page: 5px, 8px, 15px, 18px, 20px and full.

## Components

- **Main button:** background #ffffff, text #000000, 8px radius, 34px high, 14px weight 400.
- **Second button:** background #1a1a1a, text #ffffff, 8px radius, 34px high, 14px weight 400.
- **Card:** background #111111, 18px radius, 30px padding.
- **Navigation bar:** 64px high, background #000000, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #ffffff for the main action on a screen.
- Do use the accents (#d67a5c, #0099ff and #00bb88) in small areas only.
- Do keep headlines at weight 500, not bolder.
- Do tighten large headlines (-0.04em); leave running text at normal spacing.
- Do round buttons by 8px, not more.
