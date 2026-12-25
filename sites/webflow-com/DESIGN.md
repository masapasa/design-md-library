---
version: alpha
name: "Webflow"
description: "Design system of webflow.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#f0f0f0"
  text: "#080808"
  muted: "#5a5a5a"
  border: "#d8d8d8"
  primary: "#146ef5"
  on-primary: "#ffffff"
  dark:
    background: "#080808"
    surface: "#171717"
    text: "#ffffff"
    muted: "#ababab"
    border: "#363636"
    primary: "#146ef5"
    on-primary: "#ffffff"
typography:
  display:
    fontFamily: WF Visual Sans
    fontSize: 79.5px
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: -0.01em
  h2:
    fontFamily: WF Visual Sans
    fontSize: 55.7px
    fontWeight: 600
    lineHeight: 1.04
  h3:
    fontFamily: WF Visual Sans
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.4
  body:
    fontFamily: WF Visual Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
  small:
    fontFamily: WF Visual Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.6
  nav:
    fontFamily: WF Visual Sans
    fontSize: 15.9px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.01em
  button:
    fontFamily: WF Visual Sans
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.01em
  phone:
    display:
      fontFamily: WF Visual Sans
      fontSize: 46.3px
      fontWeight: 600
      lineHeight: 1.04
    h2:
      fontFamily: WF Visual Sans
      fontSize: 33.5px
      fontWeight: 600
      lineHeight: 1.04
    h3:
      fontFamily: WF Visual Sans
      fontSize: 18.1px
      fontWeight: 500
      lineHeight: 1.4
rounded:
  sm: 4px
  md: 8px
  full: 9999px
spacing:
  2xs: 4px
  xs: 5px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 21px
  2xl: 32px
  3xl: 48px
motion:
  state-change:
    duration: 300ms
    timingFunction: cubic-bezier(0.165, 0.84, 0.44, 1)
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
    height: 68px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    height: 51px
    padding: 16px 24px
  button-secondary:
    textColor: "{colors.text}"
    rounded: "{rounded.sm}"
    height: 31px
    padding: 2px 8px
  input:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    rounded: "{rounded.sm}"
    height: 74px
    padding: 0 24px
  panel:
    backgroundColor: "{colors.surface}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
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
---

# Webflow

## Overview

Webflow has a light interface: near-black (#080808) text on white (#ffffff), with vivid blue (#146ef5) for actions. Everything is set in WF Visual Sans. There is a dark theme too, which follows the visitor's system setting.

Measured with StyleGrab on https://webflow.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 98 % of the page. The site calls it `--mkto-embed-color-background`.
- **Surface (#f0f0f0):** very light gray, panels and cards that sit on the page, about 1 % of the page. The site calls it `--colors--secondary-background`.
- **Text (#080808):** near-black, headlines and running text. The site calls it `--colors--text`.
- **Muted (#5a5a5a):** dark gray, secondary text, captions and labels. The site calls it `--colors--text-secondary`.
- **Border (#d8d8d8):** light gray, hairlines between areas. The site calls it `--colors--border`.
- **Primary (#146ef5):** vivid blue, the main button and other actions; text on it is #ffffff. The site calls it `--colors--primary-accent`.

### Dark theme

- **Background (#080808):** near-black.
- **Surface (#171717):** near-black.
- **Text (#ffffff):** white.
- **Muted (#ababab):** gray.
- **Border (#363636):** near-black.
- **Primary (#146ef5):** vivid blue.

Largest gradient on the page: `linear-gradient(rgba(255, 255, 255, 0.16), rgba(0, 0, 0, 0.25) 59%, rgba(0, 0, 0, 0.5))`.

## Typography

- **WF Visual Sans** for headings, body text and navigation, weights 400, 500, 550 and 600. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | WF Visual Sans | 79.5px | 600 | 1.04 | -0.01em | 46.3px |
| Section headline | WF Visual Sans | 55.7px | 600 | 1.04 | 0 | 33.5px |
| Card headline | WF Visual Sans | 20px | 500 | 1.4 | 0 | 18.1px |
| Running text | WF Visual Sans | 16px | 400 | 1.6 | 0 | same |
| Small text | WF Visual Sans | 14px | 400 | 1.6 | 0 | same |
| Navigation | WF Visual Sans | 15.9px | 500 | 1.2 | -0.01em | same |
| Buttons | WF Visual Sans | 16px | 500 | 1.2 | -0.01em | same |

## Layout

- Sections have 80px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 4px, 5px, 6px, 8px, 12px, 16px, 21px, 24px, 32px, 48px and 80px.
- The layout changes at 768px, 992px and 1440px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 6px 13px rgba(0, 0, 0, 0.29), 0 24px 24px rgba(0, 0, 0, 0.26), 0 53px 32px rgba(0, 0, 0, 0.15), 0 95px 38px rgba(0, 0, 0, 0.04)`
- `0 9px 4px rgba(0, 0, 0, 0.12), 0 17px 17px rgba(0, 0, 0, 0.1), 0 38px 23px rgba(0, 0, 0, 0.06), 0 67px 27px rgba(0, 0, 0, 0.02)`
- `0 4px 4px rgba(8, 8, 8, 0.08), 0 1px 2px rgba(8, 8, 8, 0.2), inset 0 6px 12px rgba(255, 255, 255, 0.12), inset 0 1px 1px rgba(255, 255, 255, 0.2)`

## Shapes

- Buttons: 4px radius.
- Text fields: 4px radius.
- Radii on the page: 4px, 8px and full.

## Motion

Links and buttons change state in `300ms cubic-bezier(0.165, 0.84, 0.44, 1)`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #146ef5, text #ffffff, 4px radius, 51px high, 16px weight 500.
- **Second button:** no background, text #080808, 4px radius, 31px high, border 1px solid #d8d8d8, 16px weight 400.
- **Text field:** background #ffffff, 4px radius, 74px high, border 1px solid #d8d8d8; in focus 2px solid #146ef5.
- **Navigation bar:** 68px high, background #ffffff, stays at the top while scrolling, bottom line 1px solid #d8d8d8.

## Do's and Don'ts

- Do keep #146ef5 for the main action on a screen.
- Don't add further colors: the page gets by with the ones above.
- Do keep headlines at weight 600, not bolder.
- Do round buttons by 4px, not more.
