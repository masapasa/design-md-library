---
version: alpha
name: "The Verge"
description: "Design system of theverge.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#f6f6f6"
  text: "#131313"
  muted: "#4a4a4a"
  border: "#e9e9e9"
  primary: "#5200ff"
  on-primary: "#ffffff"
  accent-1: "#d6f31f"
typography:
  display:
    fontFamily: Manuka
    fontSize: 90px
    fontWeight: 900
    lineHeight: 0.8
  h2:
    fontFamily: Poly Sans
    fontSize: 24px
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: 0.01em
  h3:
    fontFamily: Poly Sans
    fontSize: 20px
    fontWeight: 700
    lineHeight: 1
  body:
    fontFamily: Fk Standard
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: -0.01em
  small:
    fontFamily: Poly Sans
    fontSize: 11px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: 0.1em
  button:
    fontFamily: Poly Sans Mono
    fontSize: 11px
    fontWeight: 400
    lineHeight: 1.18
    letterSpacing: 0.1em
  phone:
    display:
      fontFamily: Manuka
      fontSize: 65px
      fontWeight: 900
      lineHeight: 0.8
rounded:
  sm: 2px
  md: 3px
  full: 9999px
spacing:
  2xs: 4px
  xs: 6px
  sm: 8px
  md: 10px
  lg: 14px
  xl: 20px
  2xl: 25px
  3xl: 40px
  gutter: 18px
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
  caption:
    textColor: "{colors.muted}"
    typography: "{typography.small}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    height: 22px
    padding: 4px 5px
  button-primary-hover:
    backgroundColor: "#636363"
  panel:
    backgroundColor: "{colors.surface}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
  highlight-1:
    backgroundColor: "{colors.accent-1}"
---

# The Verge

## Overview

The Verge has a light interface: near-black (#131313) text on white (#ffffff), with vivid indigo (#5200ff) for actions. Headlines are set in Manuka, running text in Fk Standard.

Measured with StyleGrab on https://www.theverge.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 97 % of the page. The site calls it `--coral-sys-color-background`.
- **Surface (#f6f6f6):** off-white, panels and cards that sit on the page, about 3 % of the page. The site calls it `--_1tsb0yek3`.
- **Text (#131313):** near-black, headlines and running text. The site calls it `--_1tsb0ye2`.
- **Muted (#4a4a4a):** dark gray, secondary text, captions and labels. The site calls it `--coral-sys-color-muted`.
- **Border (#e9e9e9):** very light gray, hairlines between areas. The site calls it `--_1tsb0ye5`.
- **Primary (#5200ff):** vivid indigo, the main button and other actions; text on it is #ffffff. The site calls it `--coral-sys-color-primary`.
- **Accent 1 (#d6f31f):** vivid yellow, an accent for highlights and illustrations. The site calls it `--_1tsb0yegx`.

Largest gradient on the page: `linear-gradient(rgba(0, 0, 0, 0.024), rgba(0, 0, 0, 0) 45%), linear-gradient(118deg, rgba(0, 0, 0, 0.04) 0.5px, rgba(0, 0, 0, 0) 0.5px), none`.

## Typography

- **Fk Standard** for body text, weight 400. Check its license before you use it.
- **Poly Sans** for headings, weights 300, 400 and 700. Check its license before you use it.
- **Poly Sans Mono** for small parts of the page, weights 300, 400, 500, 600 and 700. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Manuka | 90px | 900 | 0.8 | 0 | 65px |
| Section headline | Poly Sans | 24px | 700 | 1.1 | 0.01em | same |
| Card headline | Poly Sans | 20px | 700 | 1 | 0 | same |
| Running text | Fk Standard | 16px | 400 | 1.3 | -0.01em | same |
| Small text | Poly Sans | 11px | 400 | 1.2 | 0.1em | same |
| Buttons | Poly Sans Mono | 11px | 400 | 1.18 | 0.1em | same |

## Layout

- Side margin 18px.
- Sections have 40px of space above and below.
- Most used distances: 4px, 6px, 8px, 10px, 12px, 14px, 16px, 20px, 24px, 25px and 30px.
- The layout changes at 550px, 768px, 901px, 1180px, 1181px and 1300px.

## Elevation & Depth

Shadows in use, strongest first:

- `inset 0 -1px 0 #5200ff`
- `0 3px 0 20px #ffffff, 0 -25px 40px rgba(0, 0, 0, 0.3)`
- `inset 0 -1px 0 #3cffd0`

## Shapes

- Buttons: 2px radius.
- Radii on the page: 2px, 3px and full.

## Components

- **Main button:** background #5200ff, text #ffffff, 2px radius, 22px high, 11px weight 400, capital letters; on hover background #636363.

## Do's and Don'ts

- Do keep #5200ff for the main action on a screen.
- Do use the accents (#d6f31f) in small areas only.
- Do keep headlines heavy (weight 900).
- Do round buttons by 2px, not more.
