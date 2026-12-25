---
version: alpha
name: "DER SPIEGEL"
description: "Design system of spiegel.de, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#f1efed"
  surface: "#ffffff"
  text: "#000000"
  muted: "#5c5a58"
  border: "#dddbd9"
  primary: "#e64415"
  on-primary: "#ffffff"
  dark:
    background: "#000000"
    text: "#f1efed"
    muted: "#bbb9b7"
    primary: "#ffffff"
    on-primary: "#e64415"
typography:
  display:
    fontFamily: DER SPIEGEL Slab Cd UI
    fontSize: 36px
    fontWeight: 800
    lineHeight: 1.08
  h2:
    fontFamily: DER SPIEGEL Slab Cd UI
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.08
  h3:
    fontFamily: DER SPIEGEL Sans UI
    fontSize: 20px
    fontWeight: 700
    lineHeight: 1.26
  body:
    fontFamily: DER SPIEGEL Sans UI
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.38
  small:
    fontFamily: DER SPIEGEL Sans UI
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.26
  nav:
    fontFamily: DER SPIEGEL Sans UI
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.26
  button:
    fontFamily: DER SPIEGEL Sans UI
    fontSize: 14px
    fontWeight: 700
    lineHeight: 1.29
  phone:
    display:
      fontFamily: DER SPIEGEL Slab Cd UI
      fontSize: 28px
      fontWeight: 800
      lineHeight: 1.08
    h2:
      fontFamily: DER SPIEGEL Slab Cd UI
      fontSize: 24px
      fontWeight: 700
      lineHeight: 1.08
rounded:
  md: 1.5px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 10px
  lg: 16px
  xl: 20px
  2xl: 45px
  gutter: 24px
  container: 1008px
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
  caption:
    textColor: "{colors.muted}"
    typography: "{typography.small}"
  navigation:
    backgroundColor: "{colors.primary}"
    height: 80px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    height: 44px
    padding: 0 16px
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    height: 48px
    padding: 0 16px
  panel:
    backgroundColor: "{colors.surface}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
  page-dark:
    backgroundColor: "{colors.dark.background}"
    textColor: "{colors.dark.text}"
  panel-dark:
    textColor: "{colors.dark.muted}"
  button-primary-dark:
    backgroundColor: "{colors.dark.primary}"
    textColor: "{colors.dark.on-primary}"
---

# DER SPIEGEL

## Overview

DER SPIEGEL has a light interface: black (#000000) text on very light gray (#f1efed), with vivid red-orange (#e64415) for actions. Headlines are set in DER SPIEGEL Slab Cd UI, running text in DER SPIEGEL Sans UI. There is a dark theme too, which follows the visitor's system setting.

Measured with StyleGrab on https://www.spiegel.de/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#f1efed):** very light gray, the page itself, about 39 % of the page.
- **Surface (#ffffff):** white, panels and cards that sit on the page, about 58 % of the page. The site calls it `--richtext-inverted-text-color`.
- **Text (#000000):** black, headlines and running text. The site calls it `--ml-elf-color-dark`.
- **Muted (#5c5a58):** warm dark gray, secondary text, captions and labels.
- **Border (#dddbd9):** light gray, hairlines between areas. The site calls it `--border-color-separator-secondary`.
- **Primary (#e64415):** vivid red-orange, the strongest color of the brand on this page; text on it is #ffffff. The site calls it `--richtext-accent-color`.

### Dark theme

- **Background (#000000):** black.
- **Text (#f1efed):** very light gray.
- **Muted (#bbb9b7):** warm light gray.
- **Primary (#ffffff):** white.

Largest gradient on the page: `linear-gradient(to top, rgb(0, 0, 0), rgba(0, 0, 0, 0))`.

## Typography

- **DER SPIEGEL Sans UI** for headings, body text and navigation, weights 400, 700 and 800. Check its license before you use it.
- **DER SPIEGEL Slab Cd UI** for headings, weights 700 and 800. Check its license before you use it.
- **DER SPIEGEL Serif UI** for small parts of the page, weight 700. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | DER SPIEGEL Slab Cd UI | 36px | 800 | 1.08 | 0 | 28px |
| Section headline | DER SPIEGEL Slab Cd UI | 32px | 700 | 1.08 | 0 | 24px |
| Card headline | DER SPIEGEL Sans UI | 20px | 700 | 1.26 | 0 | same |
| Running text | DER SPIEGEL Sans UI | 16px | 400 | 1.38 | 0 | same |
| Small text | DER SPIEGEL Sans UI | 14px | 400 | 1.26 | 0 | same |
| Navigation | DER SPIEGEL Sans UI | 16px | 700 | 1.26 | 0 | same |
| Buttons | DER SPIEGEL Sans UI | 14px | 700 | 1.29 | 0 | same |

## Layout

- Content is at most 1008px wide and centered.
- Side margin 24px on large screens, 16px on phones.
- Distances follow a 8px grid.
- Most used distances: 4px, 8px, 10px, 12px, 16px, 20px, 24px and 45px.
- The layout changes at 720px and 1020px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 1px 4px rgba(0, 0, 0, 0.1)`

## Shapes

- Buttons: 1.5px radius.
- Text fields: 1.5px radius.
- Radii on the page: 1.5px and full.

## Components

- **Main button:** background #ffffff, text #e64415, 1.5px radius, 44px high, 14px weight 700; the page shows it on #e64415.
- **Text field:** background #ffffff, 1.5px radius, 48px high, border 1px solid #000000.
- **Navigation bar:** 80px high, background #e64415, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #e64415 for the main action on a screen.
- Don't add further colors: the page gets by with the ones above.
- Do keep headlines heavy (weight 800).
- Do round buttons by 1.5px, not more.
- Don't copy this one: main button (#e64415 on #ffffff) has a contrast of 4.04 : 1, below the 4.5 : 1 that WCAG AA asks for small text; #db3900 would pass.
