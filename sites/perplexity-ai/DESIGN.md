---
version: alpha
name: "Perplexity"
description: "Design system of perplexity.ai, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#fbfbfb"
  surface: "#efefef"
  text: "#0b2833"
  muted: "#839197"
  border: "#d8dcde"
  primary: "#0b2833"
  on-primary: "#fbfbfb"
  link: "#839197"
  dark:
    background: "#15171b"
    surface: "#1b1d21"
    text: "#dbdee3"
    muted: "#787a7f"
    border: "#313337"
    link: "#787a7f"
typography:
  display:
    fontFamily: Pplx Sans
    fontSize: 26px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: -0.005em
  body:
    fontFamily: Pplx Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.43
  small:
    fontFamily: Pplx Sans
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.38
  nav:
    fontFamily: Pplx Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1
  button:
    fontFamily: Pplx Sans
    fontSize: 14px
    fontWeight: 500
    lineHeight: 2
rounded:
  sm: 10px
  md: 20px
  full: 9999px
spacing:
  xs: 4px
  sm: 6px
  md: 8px
  lg: 10px
  xl: 16px
  2xl: 20px
motion:
  state-change:
    duration: 300ms
    timingFunction: cubic-bezier(0, 0, 0.2, 1)
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
  caption:
    textColor: "{colors.muted}"
    typography: "{typography.small}"
  link:
    textColor: "{colors.link}"
  button-primary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    height: 32px
    padding: 0 12px
  button-secondary:
    textColor: "{colors.text}"
    rounded: "{rounded.full}"
    height: 24px
    padding: 0 8px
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
  divider-dark:
    backgroundColor: "{colors.dark.border}"
  link-dark:
    textColor: "{colors.dark.link}"
---

# Perplexity

## Overview

Perplexity has a light interface: deep cyan (#0b2833) text on off-white (#fbfbfb). It uses no separate action color: buttons and links stay in the text color. Everything is set in Pplx Sans. There is a dark theme too, which follows the visitor's system setting.

Measured with StyleGrab on https://www.perplexity.ai/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#fbfbfb):** off-white, the page itself, about 99 % of the page. The site calls it `--bg-base`.
- **Surface (#efefef):** very light gray, panels and cards that sit on the page, about 1 % of the page.
- **Text (#0b2833):** deep cyan, headlines and running text. The site calls it `--fg-primary`.
- **Muted (#839197):** cool gray, secondary text, captions and labels.
- **Border (#d8dcde):** cool light gray, hairlines between areas.
- **Primary (#0b2833):** deep cyan, the strongest color on the page, for actions; text on it is #fbfbfb. The site calls it `--fg-primary`.
- **Link (#839197):** cool gray, links in running text.

### Dark theme

- **Background (#15171b):** cool near-black.
- **Surface (#1b1d21):** cool near-black.
- **Text (#dbdee3):** cool light gray.
- **Muted (#787a7f):** cool gray.
- **Border (#313337):** cool near-black.
- **Link (#787a7f):** cool gray.

Largest gradient on the page: `linear-gradient(rgb(251, 251, 251), rgba(0, 0, 0, 0))`.

## Typography

- **Pplx Sans** for headings, body text and navigation, weights 400 and 500. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Pplx Sans | 26px | 400 | 1.5 | -0.005em | same |
| Running text | Pplx Sans | 14px | 400 | 1.43 | 0 | same |
| Small text | Pplx Sans | 12px | 400 | 1.38 | 0 | same |
| Navigation | Pplx Sans | 14px | 400 | 1 | 0 | same |
| Buttons | Pplx Sans | 14px | 500 | 2 | 0 | same |

## Layout

- Distances follow a 4px grid.
- Most used distances: 2px, 4px, 6px, 8px, 10px, 12px, 16px and 20px.
- The layout changes at 640px, 768px, 1024px, 1280px and 1536px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 1px 2px rgba(0, 0, 0, 0.05)`
- `inset 0 0 0 1px rgba(0, 36, 36, 0.03), inset 0 0 2px rgba(14, 42, 57, 0.07)`

## Shapes

- Buttons: 10px radius.
- Radii on the page: 10px, 20px and full.

## Motion

Links and buttons change state in `300ms cubic-bezier(0, 0, 0.2, 1)`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #efefef, text #0b2833, 10px radius, 32px high, 14px weight 500.
- **Second button:** no background, text #0b2833, fully rounded, 24px high, border 1px solid #d8dcde, 12px weight 500.

## Do's and Don'ts

- Do keep buttons and links in #0b2833; the page has no separate action color.
- Don't add further colors: the page gets by with the ones above.
- Don't set headlines in bold: the main headline has weight 400.
- Do round buttons by 10px, not more.
- Don't copy this one: muted text on the page (#839197 on #fbfbfb) has a contrast of 3.14 : 1, below the 4.5 : 1 that WCAG AA asks for small text; #69767c would pass.
- Don't copy this one: links on the page (#839197 on #fbfbfb) has a contrast of 3.14 : 1, below the 4.5 : 1 that WCAG AA asks for small text; #69767c would pass.
