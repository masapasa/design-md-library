---
version: alpha
name: "Medium"
description: "Design system of medium.com, measured on the page on December 25, 2026"
colors:
  background: "#f7f4ed"
  text: "#242424"
  heading: "#000000"
  muted: "#6b6b6b"
  primary: "#191919"
  on-primary: "#ffffff"
  dark:
    background: "#121212"
    text: "#e5e5e5"
    heading: "#ffffff"
    muted: "#b3b3b3"
    primary: "#ffffff"
    on-primary: "#121212"
typography:
  display:
    fontFamily: GT Super
    fontSize: 120px
    fontWeight: 400
    lineHeight: 0.83
    letterSpacing: -0.055em
  h2:
    fontFamily: GT Super
    fontSize: 120px
    fontWeight: 400
    lineHeight: 0.83
    letterSpacing: -0.055em
  h3:
    fontFamily: Söhne
    fontSize: 22px
    fontWeight: 400
    lineHeight: 1.27
  body:
    fontFamily: Söhne
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.54
  button:
    fontFamily: Söhne
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.4
  phone:
    display:
      fontFamily: GT Super
      fontSize: 80px
      fontWeight: 400
      lineHeight: 0.83
    h2:
      fontFamily: GT Super
      fontSize: 80px
      fontWeight: 400
      lineHeight: 0.83
    h3:
      fontFamily: Söhne
      fontSize: 20px
      fontWeight: 400
      lineHeight: 1.27
rounded:
  full: 9999px
spacing:
  xs: 8px
  container: 1192px
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
  heading:
    textColor: "{colors.heading}"
    typography: "{typography.h2}"
  caption:
    textColor: "{colors.muted}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 46px
    padding: 8px 20px
  button-primary-hover:
    backgroundColor: "#080808"
  page-dark:
    backgroundColor: "{colors.dark.background}"
    textColor: "{colors.dark.text}"
  panel-dark:
    textColor: "{colors.dark.muted}"
  button-primary-dark:
    backgroundColor: "{colors.dark.primary}"
    textColor: "{colors.dark.on-primary}"
  heading-dark:
    textColor: "{colors.dark.heading}"
---

# Medium

## Overview

Medium has a light interface: near-black (#242424) text on warm very light gray (#f7f4ed). Actions are near-black (#191919), so color comes from pictures and small accents. Headlines are set in GT Super, running text in Söhne. There is a dark theme too, which follows the visitor's system setting.

Measured with StyleGrab on https://medium.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#f7f4ed):** warm very light gray, the page itself, about 99 % of the page.
- **Text (#242424):** near-black, headlines and running text.
- **Heading (#000000):** black, headlines. The site calls it `--k-modal-header-title-color`.
- **Muted (#6b6b6b):** dark gray, secondary text, captions and labels.
- **Primary (#191919):** near-black, the main button and other actions; text on it is #ffffff.

### Dark theme

- **Background (#121212):** near-black.
- **Text (#e5e5e5):** very light gray.
- **Heading (#ffffff):** white.
- **Muted (#b3b3b3):** gray.
- **Primary (#ffffff):** white.

## Typography

- **Söhne** for headings and body text, weight 400. It is sold by Klim Type Foundry. Without a license use Inter, which is free on Google Fonts and looks similar.
- **GT Super** for headings, weight 400. It is sold by Grilli Type. Without a license use DM Serif Display, which is free on Google Fonts and looks similar.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | GT Super | 120px | 400 | 0.83 | -0.055em | 80px |
| Section headline | GT Super | 120px | 400 | 0.83 | -0.055em | 80px |
| Card headline | Söhne | 22px | 400 | 1.27 | 0 | 20px |
| Running text | Söhne | 13px | 400 | 1.54 | 0 | same |
| Buttons | Söhne | 20px | 400 | 1.4 | 0 | same |

## Layout

- Content is at most 1192px wide and centered.
- Distances follow a 4px grid.
- Most used distances: 8px.
- The layout changes at 420px, 480px, 769px, 1024px, 1440px and 1920px.

## Elevation & Depth

The design is flat: no drop shadows. Areas are separated by space alone.

## Shapes

- Buttons: fully rounded.
- Radii on the page: full.

## Components

- **Main button:** background #191919, text #ffffff, fully rounded, 46px high, border 1px solid #191919, 20px weight 400; on hover background #080808 and border 1px solid #242424.

## Do's and Don'ts

- Do keep #191919 for the main action on a screen.
- Don't add further colors: the page gets by with the ones above.
- Don't set headlines in bold: the main headline has weight 400.
- Do tighten large headlines (-0.055em); leave running text at normal spacing.
- Don't add drop shadows.
- Do make buttons fully rounded.
