---
version: alpha
name: "WhatsApp"
description: "Design system of whatsapp.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#fcf5eb"
  inverse: "#111b21"
  text: "#1c1e21"
  muted: "#5e5e5e"
  primary: "#25d366"
  on-primary: "#1c1e21"
typography:
  display:
    fontFamily: WhatsApp Sans
    fontSize: 80px
    fontWeight: 400
    lineHeight: 1
  h2:
    fontFamily: WhatsApp Sans
    fontSize: 60px
    fontWeight: 400
    lineHeight: 1
  h3:
    fontFamily: WhatsApp Sans
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1
  body:
    fontFamily: WhatsApp Sans
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.39
  small:
    fontFamily: WhatsApp Sans
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1
  nav:
    fontFamily: WhatsApp Sans
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1
  button:
    fontFamily: WhatsApp Sans
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1
  phone:
    display:
      fontFamily: WhatsApp Sans
      fontSize: 44px
      fontWeight: 400
      lineHeight: 1
    h2:
      fontFamily: WhatsApp Sans
      fontSize: 32px
      fontWeight: 400
      lineHeight: 1
    h3:
      fontFamily: WhatsApp Sans
      fontSize: 24px
      fontWeight: 400
      lineHeight: 1
    body:
      fontFamily: WhatsApp Sans
      fontSize: 16px
      fontWeight: 400
      lineHeight: 1.39
rounded:
  full: 9999px
spacing:
  2xs: 5px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 20px
  xl: 32px
  2xl: 40px
  3xl: 56px
  gutter: 32px
motion:
  state-change:
    duration: 330ms
    timingFunction: linear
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
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 45px
    padding: 12px 20px
  button-secondary:
    backgroundColor: "#ffffff"
    textColor: "{colors.text}"
    rounded: "{rounded.full}"
    height: 46px
    padding: 14px 20px
  input:
    backgroundColor: "#ffffff"
    textColor: "{colors.text}"
    rounded: "{rounded.full}"
    height: 48px
    padding: 0 20px
  inverse-section:
    backgroundColor: "{colors.inverse}"
---

# WhatsApp

## Overview

WhatsApp has a light interface: cool near-black (#1c1e21) text on warm off-white (#fcf5eb), with vivid green (#25d366) for actions. Everything is set in WhatsApp Sans.

Measured with StyleGrab on https://www.whatsapp.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#fcf5eb):** warm off-white, the page itself, about 68 % of the page.
- **Inverse (#111b21):** cool near-black, sections that switch to the opposite tone, about 23 % of the page.
- **Text (#1c1e21):** cool near-black, headlines and running text. The site calls it `--fds-primary-text`.
- **Muted (#5e5e5e):** dark gray, secondary text, captions and labels.
- **Primary (#25d366):** vivid green, the main button and other actions; text on it is #1c1e21.

## Typography

- **WhatsApp Sans** for headings, body text and navigation, weights 400 and 500. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | WhatsApp Sans | 80px | 400 | 1 | 0 | 44px |
| Section headline | WhatsApp Sans | 60px | 400 | 1 | 0 | 32px |
| Card headline | WhatsApp Sans | 32px | 400 | 1 | 0 | 24px |
| Running text | WhatsApp Sans | 18px | 400 | 1.39 | 0 | 16px |
| Small text | WhatsApp Sans | 16px | 500 | 1 | 0 | same |
| Navigation | WhatsApp Sans | 16px | 500 | 1 | 0 | same |
| Buttons | WhatsApp Sans | 16px | 500 | 1 | 0 | same |

## Layout

- Side margin 32px on large screens, 24px on phones.
- Sections have 32px of space above and below.
- Most used distances: 5px, 8px, 12px, 13px, 16px, 18px, 20px, 24px, 32px, 40px and 56px.
- The layout changes at 640px, 768px, 801px, 1024px, 1096px and 1200px.

## Elevation & Depth

The design is flat: no drop shadows. Areas are separated by space alone.

## Shapes

- Buttons: fully rounded.
- Text fields: fully rounded.
- Radii on the page: full.

## Motion

Links and buttons change state in `330ms linear`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #25d366, text #1c1e21, fully rounded, 45px high, border 1px solid #1c1e21, 16px weight 500.
- **Second button:** background #ffffff, text #1c1e21, fully rounded, 46px high, border 1px solid #111b21, 16px weight 500.
- **Text field:** background #ffffff, fully rounded, 48px high, border 1px solid #0a1014.
- **Navigation bar:** 80px high, background #fcf5eb, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #25d366 for the main action on a screen.
- Don't add further colors: the page gets by with the ones above.
- Don't set headlines in bold: the main headline has weight 400.
- Don't add drop shadows.
- Do make buttons fully rounded.
