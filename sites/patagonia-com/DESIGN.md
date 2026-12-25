---
version: alpha
name: "Patagonia"
description: "Design system of patagonia.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#f1f1f1"
  text: "#000000"
  primary: "#000000"
  on-primary: "#f1f1f1"
typography:
  display:
    fontFamily: Avenir Next
    fontSize: 48px
    fontWeight: 700
    lineHeight: 1.33
  h2:
    fontFamily: Avenir Next
    fontSize: 28px
    fontWeight: 700
    lineHeight: 1
  body:
    fontFamily: Avenir Next
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.75
  phone:
    display:
      fontFamily: Avenir Next
      fontSize: 28px
      fontWeight: 700
      lineHeight: 1.33
spacing:
  xs: 12px
  sm: 16px
  md: 32px
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
---

# Patagonia

## Overview

Patagonia has a light interface: black (#000000) text on very light gray (#f1f1f1). It uses no separate action color: buttons and links stay in the text color. Everything is set in Avenir Next.

Measured with StyleGrab on https://www.patagonia.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#f1f1f1):** very light gray, the page itself, about 100 % of the page.
- **Text (#000000):** black, headlines and running text.
- **Primary (#000000):** black, the strongest color on the page, for actions; text on it is #f1f1f1.

## Typography

- **Avenir Next** for body text and headings, weights 400 and 700. It is sold by Monotype. Without a license use Nunito Sans, which is free on Google Fonts and looks similar.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Avenir Next | 48px | 700 | 1.33 | 0 | 28px |
| Section headline | Avenir Next | 28px | 700 | 1 | 0 | same |
| Running text | Avenir Next | 16px | 400 | 1.75 | 0 | same |

## Layout

- Distances follow a 8px grid.
- Most used distances: 12px, 16px and 32px.

## Elevation & Depth

The design is flat: no drop shadows. Areas are separated by space alone.

## Shapes

- Corners are square.

## Components


## Do's and Don'ts

- Do keep buttons and links in #000000; the page has no separate action color.
- Don't add further colors: the page gets by with the ones above.
- Do keep headlines heavy (weight 700).
- Don't add drop shadows.
