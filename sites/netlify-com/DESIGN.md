---
version: alpha
name: "Netlify"
description: "Design system of netlify.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#f7f6f4"
  surface: "#ffffff"
  text: "#131619"
  muted: "#56534c"
  border: "#e7e5e0"
  primary: "#01d4e5"
  on-primary: "#131619"
  accent-1: "#317149"
  accent-2: "#065eff"
  dark:
    background: "#1b1a17"
    surface: "#282622"
    text: "#f0eeea"
    muted: "#b8b4ad"
    border: "#3d3a35"
    primary: "#01d4e5"
    on-primary: "#131619"
typography:
  display:
    fontFamily: Systemia
    fontSize: 80px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: -0.04em
  h2:
    fontFamily: Systemia
    fontSize: 60px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: -0.04em
  h3:
    fontFamily: Systemia
    fontSize: 44.9px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: -0.04em
  h4:
    fontFamily: Systemia
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: -0.02em
  body:
    fontFamily: Systemia
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: Systemia
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.35
  nav:
    fontFamily: Systemia
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.5
  button:
    fontFamily: Systemia
    fontSize: 15px
    fontWeight: 500
    lineHeight: 1
  phone:
    display:
      fontFamily: Systemia
      fontSize: 49.1px
      fontWeight: 600
      lineHeight: 1
    h2:
      fontFamily: Systemia
      fontSize: 40.7px
      fontWeight: 600
      lineHeight: 1
    h3:
      fontFamily: Systemia
      fontSize: 32px
      fontWeight: 600
      lineHeight: 1
rounded:
  xs: 2.8px
  sm: 11.3px
  md: 12px
  lg: 30px
  xl: 37px
  full: 9999px
spacing:
  2xs: 4px
  xs: 6px
  sm: 8px
  md: 11px
  lg: 16px
  xl: 22px
  2xl: 32px
  3xl: 64px
  gutter: 32px
motion:
  state-change:
    duration: 200ms
    timingFunction: cubic-bezier(0.33, 1, 0.68, 1)
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
  caption:
    textColor: "{colors.muted}"
    typography: "{typography.small}"
  navigation:
    backgroundColor: "{colors.text}"
    height: 73px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 39px
    padding: 10px 17px
  button-primary-hover:
    backgroundColor: "#60deec"
  button-secondary:
    textColor: "{colors.text}"
    rounded: "{rounded.full}"
    height: 39px
    padding: 11px 18px
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.sm}"
    padding: 13px
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.xl}"
    height: 178px
    padding: 0 16px
  panel:
    backgroundColor: "{colors.surface}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
  highlight-1:
    backgroundColor: "{colors.accent-1}"
  highlight-2:
    backgroundColor: "{colors.accent-2}"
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

# Netlify

## Overview

Netlify has a light interface: cool near-black (#131619) text on off-white (#f7f6f4), with cyan (#01d4e5) for actions. Everything is set in Systemia. There is a dark theme too in the style sheet, shown with a "dark" class.

Measured with StyleGrab on https://www.netlify.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#f7f6f4):** off-white, the page itself, about 62 % of the page. The site calls it `--color-bg`.
- **Surface (#ffffff):** white, panels and cards that sit on the page, about 36 % of the page. The site calls it `--card-bg-color`.
- **Text (#131619):** cool near-black, headlines and running text. The site calls it `--color-text`.
- **Muted (#56534c):** warm dark gray, secondary text, captions and labels. The site calls it `--color-text-weak`.
- **Border (#e7e5e0):** warm very light gray, hairlines between areas. The site calls it `--color-stroke`.
- **Primary (#01d4e5):** cyan, the main button and other actions; text on it is #131619. The site calls it `--color-brand-accent`.
- **Accent 1 (#317149):** green, an accent for highlights and illustrations.
- **Accent 2 (#065eff):** vivid blue, an accent for highlights and illustrations. The site calls it `--blockquote-accent-color`.

### Dark theme

- **Background (#1b1a17):** warm near-black.
- **Surface (#282622):** warm near-black.
- **Text (#f0eeea):** warm very light gray.
- **Muted (#b8b4ad):** warm gray.
- **Border (#3d3a35):** warm near-black.
- **Primary (#01d4e5):** cyan.

Largest gradient on the page: `linear-gradient(rgb(19, 22, 25)), linear-gradient(135deg, oklab(0.999994 0.0000455677 0.0000200868 / 0.7), oklab(0.999994 0.0000455678 0.0000200868 / 0.18) 35%, oklab(0.999994 0.0000455678 0.0000200868 / 0.18) 65%, oklab(0.999994 0.0000455678 0.0000200868 / 0.45))`.

## Typography

- **Systemia** for headings, body text and navigation, weights 400, 500 and 600. The visitor's own system font.
- **IBM Plex Mono** for small parts of the page, weight 400. It is free on Google Fonts.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Systemia | 80px | 600 | 1 | -0.04em | 49.1px |
| Section headline | Systemia | 60px | 600 | 1 | -0.04em | 40.7px |
| Card headline | Systemia | 44.9px | 600 | 1 | -0.04em | 32px |
| Small headline | Systemia | 32px | 600 | 1 | -0.02em | same |
| Running text | Systemia | 16px | 400 | 1.5 | 0 | same |
| Small text | Systemia | 12px | 400 | 1.35 | 0 | same |
| Navigation | Systemia | 16px | 500 | 1.5 | 0 | same |
| Buttons | Systemia | 15px | 500 | 1 | 0 | same |

## Layout

- Side margin 32px on large screens, 24px on phones.
- Sections have 64px of space above and below.
- Most used distances: 4px, 6px, 7px, 8px, 11px, 12px, 13px, 16px, 22px, 24px and 32px.
- The layout changes at 550px, 640px, 768px, 960px, 1152px and 1280px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 10px 20px -5px rgba(19, 22, 25, 0.06)`
- `0 0 0 1px rgba(255, 255, 255, 0.3), 0 12px 40px -12px rgba(19, 22, 25, 0.12)`
- `0 12px 40px -12px rgba(19, 22, 25, 0.12)`

## Shapes

- Buttons: fully rounded.
- Cards: 11.3px radius.
- Text fields: 37px radius.
- Radii on the page: 2.8px, 11.3px, 12px, 30px, 37px and full.

## Motion

Links and buttons change state in `200ms cubic-bezier(0.33, 1, 0.68, 1)`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #01d4e5, text #131619, fully rounded, 39px high, border 2px solid #01d4e5, 15px weight 500; the page shows it on a picture; on hover background #60deec and border 2px solid #60deec.
- **Second button:** no background, text #131619, fully rounded, 39px high, border 1px solid #131619, 15px weight 500; the page shows it on a picture.
- **Card:** background #ffffff, 11.3px radius, border 1px solid #e7e5e0, 13px padding.
- **Text field:** background #ffffff, 37px radius, 178px high, border 1px solid #e7e5e0.
- **Navigation bar:** 73px high, background #131619, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #01d4e5 for the main action on a screen.
- Do use the accents (#317149 and #065eff) in small areas only.
- Do keep headlines at weight 600, not bolder.
- Do tighten large headlines (-0.04em); leave running text at normal spacing.
- Do make buttons fully rounded.
