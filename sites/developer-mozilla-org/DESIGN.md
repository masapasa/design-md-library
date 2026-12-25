---
version: alpha
name: "MDN"
description: "Design system of developer.mozilla.org, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#f7f7f8"
  inverse: "#212426"
  text: "#000000"
  muted: "#51565d"
  border: "#c3c7cb"
  primary: "#000000"
  on-primary: "#ffffff"
  accent-1: "#a4cefe"
  dark:
    background: "#18191b"
    surface: "#212426"
    text: "#ffffff"
    muted: "#c3c7cb"
    border: "#51565d"
    primary: "#ffffff"
    on-primary: "#000000"
    link: "#a4cefe"
typography:
  display:
    fontFamily: Inter
    fontSize: 40px
    fontWeight: 400
    lineHeight: 1.5
  h2:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: 500
    lineHeight: 1.5
  h4:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.5
  body:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: Inter
    fontSize: 12.8px
    fontWeight: 400
    lineHeight: 1.2
  nav:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1
  button:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 450
    lineHeight: 1
rounded:
  sm: 4px
  md: 8px
  full: 9999px
spacing:
  xs: 4px
  sm: 6px
  md: 8px
  lg: 11px
  xl: 16px
  2xl: 24px
  3xl: 32px
  gutter: 16px
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
  caption:
    textColor: "{colors.muted}"
    typography: "{typography.small}"
  navigation:
    backgroundColor: "#18191b"
    height: 98px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    height: 34px
    padding: 7px 7px
  button-primary-hover:
    backgroundColor: "{colors.border}"
  card:
    backgroundColor: "{colors.background}"
    rounded: "{rounded.md}"
    padding: 16px
  panel:
    backgroundColor: "{colors.surface}"
  inverse-section:
    backgroundColor: "{colors.inverse}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
  highlight-1:
    backgroundColor: "{colors.accent-1}"
  page-dark:
    backgroundColor: "{colors.dark.background}"
    textColor: "{colors.dark.text}"
  panel-dark:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.muted}"
  button-primary-dark:
    backgroundColor: "{colors.dark.primary}"
    textColor: "{colors.dark.on-primary}"
  divider-dark:
    backgroundColor: "{colors.dark.border}"
  link-dark:
    textColor: "{colors.dark.link}"
---

# MDN

## Overview

MDN has a light interface: black (#000000) text on white (#ffffff). It uses no separate action color: buttons and links stay in the text color. Everything is set in Inter. There is a dark theme too, which follows the visitor's system setting.

Measured with StyleGrab on https://developer.mozilla.org/en-US/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 53 % of the page. The site calls it `--color-white`.
- **Surface (#f7f7f8):** off-white, panels and cards that sit on the page, about 17 % of the page. The site calls it `--color-gray-90`.
- **Inverse (#212426):** cool near-black, sections that switch to the opposite tone, about 22 % of the page. The site calls it `--color-gray-10`.
- **Text (#000000):** black, headlines and running text. The site calls it `--color-black`.
- **Muted (#51565d):** cool dark gray, secondary text, captions and labels. The site calls it `--color-gray-40`.
- **Border (#c3c7cb):** cool light gray, hairlines between areas. The site calls it `--color-gray-60`.
- **Primary (#000000):** black, the strongest color on the page, for actions; text on it is #ffffff. The site calls it `--color-black`.
- **Accent 1 (#a4cefe):** blue, an accent for highlights and illustrations. The site calls it `--color-blue-80`.

### Dark theme

- **Background (#18191b):** cool near-black.
- **Surface (#212426):** cool near-black.
- **Text (#ffffff):** white.
- **Muted (#c3c7cb):** cool light gray.
- **Border (#51565d):** cool dark gray.
- **Primary (#ffffff):** white.
- **Link (#a4cefe):** blue.

## Typography

- **Inter** for headings, body text and navigation, weights 400 and 500. It is free on Google Fonts.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Inter | 40px | 400 | 1.5 | 0 | same |
| Section headline | Inter | 24px | 500 | 1.5 | 0 | same |
| Small headline | Inter | 16px | 500 | 1.5 | 0 | same |
| Running text | Inter | 16px | 400 | 1.5 | 0 | same |
| Small text | Inter | 12.8px | 400 | 1.2 | 0 | same |
| Navigation | Inter | 16px | 400 | 1 | 0 | same |
| Buttons | Inter | 14px | 450 | 1 | 0 | same |

## Layout

- Side margin 16px.
- Sections have 32px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 2px, 4px, 6px, 7px, 8px, 11px, 12px, 16px, 18px, 24px and 32px.

## Elevation & Depth

The design is flat: no drop shadows. Areas are separated by hairlines in #c3c7cb.

## Shapes

- Buttons: 4px radius.
- Cards: 8px radius.
- Radii on the page: 4px, 8px and full.

## Components

- **Main button:** background #ffffff, text #000000, 4px radius, 34px high, 14px weight 450; the page shows it on #212426; on the page's own background (#ffffff) it would not show, so turn it around there (background #000000, text #ffffff); on hover background #c3c7cb.
- **Card:** background #ffffff, 8px radius, border 1px solid #c3c7cb, 16px padding.
- **Navigation bar:** 98px high, background #18191b, stays at the top while scrolling.

## Do's and Don'ts

- Do keep buttons and links in #000000; the page has no separate action color.
- Do use the accents (#a4cefe) in small areas only.
- Don't set headlines in bold: the main headline has weight 400.
- Don't add drop shadows.
- Do round buttons by 4px, not more.
