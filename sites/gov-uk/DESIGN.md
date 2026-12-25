---
version: alpha
name: "GOV.UK"
description: "Design system of gov.uk, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#f4f8fb"
  inverse: "#1d70b8"
  text: "#0b0c0c"
  border: "#cecece"
  primary: "#1a65a6"
  on-primary: "#ffffff"
typography:
  display:
    fontFamily: GDS Transport
    fontSize: 64px
    fontWeight: 700
    lineHeight: 1.07
  h2:
    fontFamily: GDS Transport
    fontSize: 36px
    fontWeight: 700
    lineHeight: 1.11
  h3:
    fontFamily: GDS Transport
    fontSize: 24px
    fontWeight: 700
    lineHeight: 1.25
  h4:
    fontFamily: GDS Transport
    fontSize: 19px
    fontWeight: 700
    lineHeight: 1.32
  body:
    fontFamily: GDS Transport
    fontSize: 19px
    fontWeight: 400
    lineHeight: 1.32
  small:
    fontFamily: GDS Transport
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.25
  phone:
    display:
      fontFamily: GDS Transport
      fontSize: 40px
      fontWeight: 700
      lineHeight: 1.07
    h2:
      fontFamily: GDS Transport
      fontSize: 32px
      fontWeight: 700
      lineHeight: 1.11
rounded:
  none: 0px
spacing:
  2xs: 4px
  xs: 5px
  sm: 10px
  md: 15px
  lg: 19px
  xl: 30px
  2xl: 40px
  3xl: 60px
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
  navigation:
    backgroundColor: "{colors.inverse}"
    height: 62px
  button-secondary:
    textColor: "{colors.text}"
    rounded: "{rounded.none}"
    height: 37px
    padding: 8px 10px
  card:
    backgroundColor: "{colors.background}"
    rounded: "{rounded.none}"
  panel:
    backgroundColor: "{colors.surface}"
  inverse-section:
    backgroundColor: "{colors.inverse}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
---

# GOV.UK

## Overview

GOV.UK has a light interface: near-black (#0b0c0c) text on white (#ffffff), with blue (#1a65a6) for actions. Everything is set in GDS Transport.

Measured with StyleGrab on https://www.gov.uk/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 73 % of the page. The site calls it `--background-color`.
- **Surface (#f4f8fb):** cool off-white, panels and cards that sit on the page, about 18 % of the page. The site calls it `--govuk-surface-background-colour`.
- **Inverse (#1d70b8):** blue, sections that switch to the opposite tone, about 9 % of the page. The site calls it `--content-link-color`.
- **Text (#0b0c0c):** near-black, headlines and running text. The site calls it `--foreground-color`.
- **Border (#cecece):** light gray, hairlines between areas. The site calls it `--app-border-color`.
- **Primary (#1a65a6):** blue, links and other actions; text on it is #ffffff. The site calls it `--govuk-link-colour`.

## Typography

- **GDS Transport** for headings and body text, weights 400 and 700. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | GDS Transport | 64px | 700 | 1.07 | 0 | 40px |
| Section headline | GDS Transport | 36px | 700 | 1.11 | 0 | 32px |
| Card headline | GDS Transport | 24px | 700 | 1.25 | 0 | same |
| Small headline | GDS Transport | 19px | 700 | 1.32 | 0 | same |
| Running text | GDS Transport | 19px | 400 | 1.32 | 0 | same |
| Small text | GDS Transport | 16px | 700 | 1.25 | 0 | same |

## Layout

- Sections have 40px of space above and below.
- Distances follow a 5px grid.
- Most used distances: 4px, 5px, 6px, 10px, 15px, 19px, 20px, 30px, 32px, 40px and 60px.
- The layout changes at 320px, 360px, 641px, 769px, 1020px and 1281px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 3px 0 #0b0c0c`

## Shapes

- Cards: square.

## Components

- **Second button:** no background, text #0b0c0c, square, 37px high, border 1px solid #0b0c0c, 16px weight 400.
- **Card:** background #ffffff, square, border 1px solid #cecece.
- **Navigation bar:** 62px high, background #1d70b8.

## Do's and Don'ts

- Do keep #1a65a6 for the main action on a screen.
- Don't add further colors: the page gets by with the ones above.
- Do keep headlines heavy (weight 700).
