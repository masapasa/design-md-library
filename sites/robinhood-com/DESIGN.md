---
version: alpha
name: "Robinhood"
description: "Design system of robinhood.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ccff00"
  inverse: "#1c180d"
  text: "#110e08"
  border: "#ccff00"
  primary: "#110e08"
  on-primary: "#ccff00"
typography:
  display:
    fontFamily: Martina Plantijn
    fontSize: 110px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: -0.005em
  h2:
    fontFamily: Phonic
    fontSize: 52px
    fontWeight: 400
    lineHeight: 1.19
    letterSpacing: -0.029em
  h3:
    fontFamily: Phonic
    fontSize: 40px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: -0.025em
  body:
    fontFamily: Phonic
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: -0.016em
  small:
    fontFamily: Phonic
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.58
    letterSpacing: -0.008em
  nav:
    fontFamily: Phonic
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: -0.016em
  button:
    fontFamily: Phonic
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: -0.016em
  phone:
    display:
      fontFamily: Martina Plantijn
      fontSize: 60px
      fontWeight: 400
      lineHeight: 1
    h2:
      fontFamily: Phonic
      fontSize: 40px
      fontWeight: 400
      lineHeight: 1.19
    h3:
      fontFamily: Phonic
      fontSize: 28px
      fontWeight: 400
      lineHeight: 1.2
rounded:
  none: 0px
  full: 9999px
spacing:
  xs: 5px
  sm: 8px
  md: 10px
  lg: 24px
  xl: 30px
  2xl: 50px
  gutter: 24px
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
  navigation:
    backgroundColor: "#000000"
    height: 64px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 44px
    padding: 0 32px
  button-secondary:
    backgroundColor: "{colors.primary}"
    textColor: "#ffffff"
    rounded: "{rounded.full}"
    height: 44px
    padding: 0 32px
  card:
    backgroundColor: "{colors.background}"
    rounded: "{rounded.none}"
    padding: 24px
  inverse-section:
    backgroundColor: "{colors.inverse}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
---

# Robinhood

## Overview

Robinhood has a light interface: warm near-black (#110e08) text on vivid lime green (#ccff00). It uses no separate action color: buttons and links stay in the text color. Headlines are set in Martina Plantijn, running text in Phonic.

Measured with StyleGrab on https://robinhood.com/us/en/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ccff00):** vivid lime green, the page itself, about 62 % of the page.
- **Inverse (#1c180d):** warm near-black, sections that switch to the opposite tone, about 36 % of the page.
- **Text (#110e08):** warm near-black, headlines and running text.
- **Border (#ccff00):** vivid lime green, hairlines between areas.
- **Primary (#110e08):** warm near-black, the strongest color on the page, for actions; text on it is #ccff00.

Largest gradient on the page: `linear-gradient(to top, rgb(204, 255, 0) 0px, rgb(204, 255, 0) 80px, rgba(0, 0, 0, 0) 80px)`.

## Typography

- **Phonic** for headings, body text and navigation, weights 400 and 700. Check its license before you use it.
- **Martina Plantijn** for headings, weight 400. It is sold by Klim Type Foundry. Without a license use Newsreader, which is free on Google Fonts and looks similar.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Martina Plantijn | 110px | 400 | 1 | -0.005em | 60px |
| Section headline | Phonic | 52px | 400 | 1.19 | -0.029em | 40px |
| Card headline | Phonic | 40px | 400 | 1.2 | -0.025em | 28px |
| Running text | Phonic | 16px | 400 | 1.5 | -0.016em | same |
| Small text | Phonic | 12px | 400 | 1.58 | -0.008em | same |
| Navigation | Phonic | 16px | 400 | 1.5 | -0.016em | same |
| Buttons | Phonic | 16px | 400 | 1.5 | -0.016em | same |

## Layout

- Side margin 24px.
- Sections have 50px of space above and below.
- Distances follow a 8px grid.
- Most used distances: 5px, 6px, 8px, 10px, 12px, 24px, 30px and 32px.
- The layout changes at 426px, 485px, 768px, 1024px, 1049px and 1280px.

## Elevation & Depth

The design is flat: no drop shadows. Areas are separated by hairlines in #ccff00.

## Shapes

- Buttons: fully rounded.
- Cards: square.
- Radii on the page: full.

## Components

- **Main button:** background #ccff00, text #110e08, fully rounded, 44px high, border 1px solid #ccff00, 16px weight 400; the page shows it on #000000; on the page's own background (#ccff00) it would not show, so use the second button there.
- **Second button:** background #110e08, text #ffffff, fully rounded, 44px high, border 1px solid #110e08, 16px weight 400; the page shows it on #000000.
- **Card:** background #ccff00, square, border 1px solid #35322d, 24px padding.
- **Navigation bar:** 64px high, background #000000, stays at the top while scrolling.

## Do's and Don'ts

- Do keep buttons and links in #110e08; the page has no separate action color.
- Don't add further colors: the page gets by with the ones above.
- Don't set headlines in bold: the main headline has weight 400.
- Don't add drop shadows.
- Do make buttons fully rounded.
