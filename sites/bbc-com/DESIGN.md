---
version: alpha
name: "BBC"
description: "Design system of bbc.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#f8f8f8"
  inverse: "#141618"
  text: "#202224"
  muted: "#545658"
  border: "#e6e8ea"
  primary: "#0071f1"
  on-primary: "#ffffff"
typography:
  display:
    fontFamily: BBC Reith Serif
    fontSize: 28px
    fontWeight: 500
    lineHeight: 1.14
    letterSpacing: -0.02em
  h2:
    fontFamily: BBC Reith Serif
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.22
    letterSpacing: -0.02em
  h4:
    fontFamily: BBC Reith Serif
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.29
    letterSpacing: -0.02em
  body:
    fontFamily: BBC Reith Serif
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.29
  small:
    fontFamily: BBC Reith Sans
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.17
    letterSpacing: -0.01em
  button:
    fontFamily: BBC Reith Sans
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.13
  phone:
    display:
      fontFamily: BBC Reith Serif
      fontSize: 24px
      fontWeight: 500
      lineHeight: 1.14
rounded:
  none: 0px
  full: 9999px
spacing:
  xs: 4px
  sm: 6px
  md: 8px
  lg: 12px
  xl: 16px
  2xl: 20px
  3xl: 48px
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
    height: 80px
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    height: 34px
    padding: 6px 12px
  button-primary-hover:
    backgroundColor: "#0051ad"
  button-secondary:
    backgroundColor: "{colors.background}"
    textColor: "#000000"
    rounded: "{rounded.none}"
    height: 44px
    padding: 6px 12px
  panel:
    backgroundColor: "{colors.surface}"
  inverse-section:
    backgroundColor: "{colors.inverse}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
---

# BBC

## Overview

BBC has a light interface: cool near-black (#202224) text on white (#ffffff), with vivid blue (#0071f1) for actions. Everything is set in BBC Reith Serif.

Measured with StyleGrab on https://www.bbc.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 67 % of the page.
- **Surface (#f8f8f8):** off-white, panels and cards that sit on the page, about 28 % of the page.
- **Inverse (#141618):** cool near-black, sections that switch to the opposite tone, about 5 % of the page.
- **Text (#202224):** cool near-black, headlines and running text.
- **Muted (#545658):** cool dark gray, secondary text, captions and labels.
- **Border (#e6e8ea):** very light gray, hairlines between areas.
- **Primary (#0071f1):** vivid blue, the main button and other actions; text on it is #ffffff.

## Typography

- **BBC Reith Serif** for headings and body text, weights 400 and 500. Check its license before you use it.
- **BBC Reith Sans** for small parts of the page, weights 400, 500 and 800. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | BBC Reith Serif | 28px | 500 | 1.14 | -0.02em | 24px |
| Section headline | BBC Reith Serif | 18px | 500 | 1.22 | -0.02em | same |
| Small headline | BBC Reith Serif | 14px | 500 | 1.29 | -0.02em | same |
| Running text | BBC Reith Serif | 14px | 400 | 1.29 | 0 | same |
| Small text | BBC Reith Sans | 12px | 400 | 1.17 | -0.01em | same |
| Buttons | BBC Reith Sans | 16px | 500 | 1.13 | 0 | same |

## Layout

- Distances follow a 4px grid.
- Most used distances: 2px, 4px, 6px, 8px, 9px, 12px, 16px, 20px, 24px and 48px.
- The layout changes at 400px, 600px, 721px, 900px, 1008px and 1280px.

## Elevation & Depth

The design is flat: no drop shadows. Areas are separated by hairlines in #e6e8ea.

## Shapes

- Buttons: square.
- Radii on the page: full.

## Components

- **Main button:** background #0071f1, text #ffffff, square, 34px high, border 2px solid #0071f1, 16px weight 500; on hover background #0051ad and border 2px solid #0051ad.
- **Second button:** background #ffffff, text #000000, square, 44px high, border 2px solid #ffffff, 16px weight 500; the page shows it on a picture; on the page's own background (#ffffff) it would not show, so turn it around there (background #000000, text #ffffff).
- **Navigation bar:** 80px high, background #ffffff, stays at the top while scrolling, bottom line 1px solid #e6e8ea.

## Do's and Don'ts

- Do keep #0071f1 for the main action on a screen.
- Don't add further colors: the page gets by with the ones above.
- Do keep headlines at weight 500, not bolder.
- Do tighten large headlines (-0.02em); leave running text at normal spacing.
- Don't add drop shadows.
- Do keep the corners of buttons square.
