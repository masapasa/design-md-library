---
version: alpha
name: "Duolingo"
description: "Design system of duolingo.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  inverse: "#100f3e"
  text: "#777777"
  heading: "#58cc02"
  muted: "#afafaf"
  border: "#e5e5e5"
  primary: "#58cc02"
  on-primary: "#ffffff"
  accent-1: "#a5ed6e"
  accent-2: "#100f3e"
  accent-3: "#1cb0f6"
  accent-4: "#d7ffb8"
  accent-5: "#042c60"
typography:
  display:
    fontFamily: Duolingo Sans
    fontSize: 32px
    fontWeight: 700
  body:
    fontFamily: Duolingo Sans
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.41
  small:
    fontFamily: Duolingo Sans
    fontSize: 15px
    fontWeight: 700
    lineHeight: 1.47
  nav:
    fontFamily: Duolingo Sans
    fontSize: 15px
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: 0.053em
  button:
    fontFamily: Duolingo Sans
    fontSize: 15px
    fontWeight: 700
    letterSpacing: 0.053em
rounded:
  md: 12px
spacing:
  2xs: 8px
  xs: 10px
  sm: 16px
  md: 24px
  lg: 32px
  xl: 40px
  2xl: 80px
  3xl: 101px
motion:
  state-change:
    duration: 200ms
    timingFunction: ease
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
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    height: 50px
    padding: 0 16px
  button-secondary:
    backgroundColor: "{colors.background}"
    textColor: "#4b4b4b"
    rounded: "{rounded.md}"
    height: 63px
    padding: 10px 14px
  inverse-section:
    backgroundColor: "{colors.inverse}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
  highlight-1:
    backgroundColor: "{colors.accent-1}"
  highlight-2:
    backgroundColor: "{colors.accent-2}"
  highlight-3:
    backgroundColor: "{colors.accent-3}"
  highlight-4:
    backgroundColor: "{colors.accent-4}"
  highlight-5:
    backgroundColor: "{colors.accent-5}"
---

# Duolingo

## Overview

Duolingo has a light interface: gray (#777777) text on white (#ffffff), with vivid green (#58cc02) for actions. Everything is set in Duolingo Sans.

Measured with StyleGrab on https://www.duolingo.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 65 % of the page.
- **Inverse (#100f3e):** deep indigo, sections that switch to the opposite tone, about 15 % of the page.
- **Text (#777777):** gray, headlines and running text.
- **Heading (#58cc02):** vivid green, headlines.
- **Muted (#afafaf):** gray, secondary text, captions and labels.
- **Border (#e5e5e5):** very light gray, hairlines between areas.
- **Primary (#58cc02):** vivid green, the main button and other actions; text on it is #ffffff.
- **Accent 1 (#a5ed6e):** vivid lime green, an accent for highlights and illustrations.
- **Accent 2 (#100f3e):** deep indigo, an accent for highlights and illustrations.
- **Accent 3 (#1cb0f6):** blue, an accent for highlights and illustrations.
- **Accent 4 (#d7ffb8):** lime green, an accent for highlights and illustrations.
- **Accent 5 (#042c60):** navy, an accent for highlights and illustrations.

## Typography

- **Duolingo Sans** for headings, body text and navigation, weights 400 and 700. Check its license before you use it.
- **Feather** for headings, weight 700. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Duolingo Sans | 32px | 700 | normal | 0 | same |
| Running text | Duolingo Sans | 17px | 400 | 1.41 | 0 | same |
| Small text | Duolingo Sans | 15px | 700 | 1.47 | 0 | same |
| Navigation | Duolingo Sans | 15px | 700 | 1.15 | 0.053em | same |
| Buttons | Duolingo Sans | 15px | 700 | normal | 0.053em | same |

## Layout

- Sections have 96px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 8px, 10px, 12px, 16px, 24px, 32px, 40px, 48px, 80px, 96px and 101px.
- The layout changes at 400px, 426px and 550px.

## Elevation & Depth

The design is flat: no drop shadows. Areas are separated by hairlines in #e5e5e5.

## Shapes

- Buttons: 12px radius.
- Radii on the page: 12px.

## Motion

Links and buttons change state in `200ms ease`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #58cc02, text #ffffff, 12px radius, 50px high, 15px weight 700, capital letters.
- **Second button:** background #ffffff, text #4b4b4b, 12px radius, 63px high, border 2px solid #e5e5e5, 17px weight 700; the page shows it on a picture.

## Do's and Don'ts

- Do keep #58cc02 for the main action on a screen.
- Do use the accents (#a5ed6e, #100f3e, #1cb0f6, #d7ffb8 and #042c60) in small areas only.
- Do keep headlines heavy (weight 700).
- Don't add drop shadows.
- Do round buttons by 12px, not more.
- Don't copy this one: text on the page (#777777 on #ffffff) has a contrast of 4.48 : 1, below the 4.5 : 1 that WCAG AA asks for small text; #767676 would pass.
- Don't copy this one: muted text on the page (#afafaf on #ffffff) has a contrast of 2.19 : 1, below the 4.5 : 1 that WCAG AA asks for small text; #757575 would pass.
- Don't copy this one: main button (#ffffff on #58cc02) has a contrast of 2.09 : 1, below the 4.5 : 1 that WCAG AA asks for small text; with #388703 as the background it would pass.
