---
version: alpha
name: "Telegram"
description: "Design system of telegram.org, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  text: "#333333"
  heading: "#0088cc"
  muted: "#888888"
  border: "#e8e8e8"
  primary: "#0088cc"
  on-primary: "#111111"
  dark:
    background: "#17212b"
    text: "#e9edf1"
    heading: "#5eb0f3"
    muted: "#828d99"
    border: "#2a333c"
    primary: "#5eb0f3"
    on-primary: "#111111"
typography:
  display:
    fontFamily: system-ui
    fontSize: 23px
    fontWeight: 600
    lineHeight: 1.1
  h4:
    fontFamily: system-ui
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.6
  body:
    fontFamily: system-ui
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.58
  small:
    fontFamily: system-ui
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.5
  phone:
    display:
      fontFamily: system-ui
      fontSize: 16px
      fontWeight: 600
      lineHeight: 1.1
spacing:
  xs: 5px
  sm: 9px
  md: 15px
  lg: 20px
  xl: 40px
  2xl: 160px
motion:
  state-change:
    duration: 200ms
    timingFunction: ease-in-out
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
  heading:
    textColor: "{colors.heading}"
  caption:
    textColor: "{colors.muted}"
    typography: "{typography.small}"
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
  divider-dark:
    backgroundColor: "{colors.dark.border}"
  heading-dark:
    textColor: "{colors.dark.heading}"
---

# Telegram

## Overview

Telegram has a light interface: near-black (#333333) text on white (#ffffff), with blue (#0088cc) for actions. Everything is set in System UI. There is a dark theme too in the style sheet, shown with a "dark" class.

Measured with StyleGrab on https://telegram.org/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 100 % of the page. The site calls it `--box-bg`.
- **Text (#333333):** near-black, headlines and running text.
- **Heading (#0088cc):** blue, headlines. The site calls it `--bullet-color`.
- **Muted (#888888):** gray, secondary text, captions and labels.
- **Border (#e8e8e8):** very light gray, hairlines between areas.
- **Primary (#0088cc):** blue, links and other actions; text on it is #111111. The site calls it `--bullet-color`.

### Dark theme

- **Background (#17212b):** cool near-black.
- **Text (#e9edf1):** cool very light gray.
- **Heading (#5eb0f3):** blue.
- **Muted (#828d99):** cool gray.
- **Border (#2a333c):** cool near-black.
- **Primary (#5eb0f3):** blue.

## Typography

- **System UI** for headings and body text, weights 300, 400, 500, 600 and 700. The visitor's own system font.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | System UI | 23px | 600 | 1.1 | 0 | 16px |
| Small headline | System UI | 16px | 600 | 1.6 | 0 | same |
| Running text | System UI | 15px | 400 | 1.58 | 0 | same |
| Small text | System UI | 12px | 400 | 1.5 | 0 | same |

## Layout

- Most used distances: 5px, 6px, 9px, 10px, 15px, 16px, 17px, 20px, 40px and 160px.
- The layout changes at 670px, 768px, 800px, 992px, 1200px and 1201px.

## Elevation & Depth

The design is flat: no drop shadows. Areas are separated by hairlines in #e8e8e8.

## Shapes

- Corners are square.

## Motion

Links and buttons change state in `200ms ease-in-out`. Honour `prefers-reduced-motion`.

## Components


## Do's and Don'ts

- Do keep #0088cc for the main action on a screen.
- Don't add further colors: the page gets by with the ones above.
- Do keep headlines at weight 600, not bolder.
- Don't add drop shadows.
- Don't copy this one: muted text on the page (#888888 on #ffffff) has a contrast of 3.54 : 1, below the 4.5 : 1 that WCAG AA asks for small text; #767676 would pass.
