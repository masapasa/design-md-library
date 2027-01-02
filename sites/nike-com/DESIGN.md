---
version: alpha
name: "Nike"
description: "Design system of nike.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#f5f5f5"
  text: "#111111"
  primary: "#111111"
  on-primary: "#ffffff"
  accent-1: "#ff7334"
typography:
  display:
    fontFamily: Futura
    fontSize: 76px
    fontWeight: 500
    lineHeight: 0.9
  h2:
    fontFamily: Helvetica Now Display
    fontSize: 24px
    fontWeight: 500
    lineHeight: 1.2
  h3:
    fontFamily: Helvetica Now Display
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.2
  body:
    fontFamily: Helvetica Now Text
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: Helvetica Now Text
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.5
  nav:
    fontFamily: Helvetica Now Text
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.5
  button:
    fontFamily: Helvetica Now Text
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.5
  phone:
    display:
      fontFamily: Futura
      fontSize: 40px
      fontWeight: 500
      lineHeight: 0.9
rounded:
  full: 9999px
spacing:
  xs: 6px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  2xl: 30px
  3xl: 48px
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
  navigation:
    backgroundColor: "{colors.background}"
    height: 96px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 36px
    padding: 6px 16px
  panel:
    backgroundColor: "{colors.surface}"
  highlight-1:
    backgroundColor: "{colors.accent-1}"
---

# Nike

## Overview

Nike has a light interface: near-black (#111111) text on white (#ffffff). It uses no separate action color: buttons and links stay in the text color. Headlines are set in Futura, running text in Helvetica Now Text.

Measured with StyleGrab on https://www.nike.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 97 % of the page. The site calls it `--pds-color-white`.
- **Surface (#f5f5f5):** off-white, panels and cards that sit on the page, about 3 % of the page. The site calls it `--podium-cds-color-bg-image`.
- **Text (#111111):** near-black, headlines and running text. The site calls it `--pds-color-text-primary`.
- **Primary (#111111):** near-black, the strongest color on the page, for actions; text on it is #ffffff. The site calls it `--pds-color-text-primary`.
- **Accent 1 (#ff7334):** vivid red-orange, an accent for highlights and illustrations.

## Typography

- **Helvetica Now Text** for navigation and body text, weights 400 and 500. It is sold by Monotype. Without a license use Inter, which is free on Google Fonts and looks similar.
- **Helvetica Now Display** for small parts of the page, weight 500. It is sold by Monotype. Without a license use Inter, which is free on Google Fonts and looks similar.
- **Futura** for headings, weight 500. It is sold by Monotype. Without a license use Jost, which is free on Google Fonts and looks similar.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Futura | 76px | 500 | 0.9 | 0 | 40px |
| Section headline | Helvetica Now Display | 24px | 500 | 1.2 | 0 | same |
| Card headline | Helvetica Now Display | 20px | 500 | 1.2 | 0 | same |
| Running text | Helvetica Now Text | 16px | 400 | 1.5 | 0 | same |
| Small text | Helvetica Now Text | 12px | 500 | 1.5 | 0 | same |
| Navigation | Helvetica Now Text | 12px | 500 | 1.5 | 0 | same |
| Buttons | Helvetica Now Text | 16px | 500 | 1.5 | 0 | same |

## Layout

- Sections have 56px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 2px, 6px, 8px, 12px, 16px, 18px, 24px, 30px, 36px and 48px.
- The layout changes at 320px, 600px, 960px, 961px, 1440px and 1920px.

## Elevation & Depth

The design is flat: no drop shadows. Areas are separated by a change of background to #f5f5f5.

## Shapes

- Buttons: fully rounded.
- Radii on the page: full.

## Components

- **Main button:** background #ffffff, text #111111, fully rounded, 36px high, 16px weight 500; the page shows it on a picture; on the page's own background (#ffffff) it would not show, so turn it around there (background #111111, text #ffffff).
- **Navigation bar:** 96px high, background #ffffff, stays at the top while scrolling.

## Do's and Don'ts

- Do keep buttons and links in #111111; the page has no separate action color.
- Do use the accents (#ff7334) in small areas only.
- Do keep headlines at weight 500, not bolder.
- Don't add drop shadows.
- Do make buttons fully rounded.
