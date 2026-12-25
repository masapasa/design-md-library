---
version: alpha
name: "Superhuman"
description: "Design system of superhuman.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#f7f5f2"
  surface: "#e8e0ff"
  inverse: "#421d24"
  text: "#292827"
  muted: "#636360"
  border: "#e3e3e2"
  primary: "#714cb6"
  on-primary: "#ffffff"
  accent-1: "#281647"
  accent-2: "#d4c7ff"
  dark:
    background: "#421d24"
    inverse: "#dedbd5"
    text: "#ffffff"
    muted: "#ced9d9"
    border: "#67494e"
    primary: "#c7b7f6"
    on-primary: "#292827"
typography:
  display:
    fontFamily: Super Sans
    fontSize: 64px
    fontWeight: 440
    lineHeight: 0.96
  h2:
    fontFamily: Super Sans
    fontSize: 49px
    fontWeight: 360
    lineHeight: 1.2
    letterSpacing: -0.027em
  h3:
    fontFamily: Super Sans
    fontSize: 25px
    fontWeight: 360
    lineHeight: 1.2
    letterSpacing: -0.027em
  h4:
    fontFamily: Super Sans
    fontSize: 18.7px
    fontWeight: 600
    lineHeight: 1.5
  body:
    fontFamily: Super Sans
    fontSize: 14px
    fontWeight: 360
    lineHeight: 1.5
  small:
    fontFamily: Super Sans
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1.5
  nav:
    fontFamily: Super Sans
    fontSize: 16px
    fontWeight: 360
    lineHeight: 1.2
  button:
    fontFamily: Super Sans
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1
  phone:
    display:
      fontFamily: Super Sans
      fontSize: 32px
      fontWeight: 440
      lineHeight: 0.96
    h2:
      fontFamily: Super Sans
      fontSize: 32px
      fontWeight: 360
      lineHeight: 1.2
    h3:
      fontFamily: Super Sans
      fontSize: 20px
      fontWeight: 360
      lineHeight: 1.2
rounded:
  sm: 8px
  md: 12px
  lg: 16px
  full: 9999px
spacing:
  2xs: 4px
  xs: 6px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 20px
  2xl: 32px
  3xl: 96px
  gutter: 32px
motion:
  state-change:
    duration: 200ms
    timingFunction: ease
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
  caption:
    textColor: "{colors.muted}"
    typography: "{typography.small}"
  navigation:
    backgroundColor: "#ffffff"
    height: 67px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    height: 52px
    padding: 6px 20px
  button-primary-hover:
    backgroundColor: "#533192"
  button-secondary:
    backgroundColor: "#1b1938"
    textColor: "#ffffff"
    rounded: "{rounded.md}"
    height: 50px
    padding: 6px 16px
  card:
    backgroundColor: "#f2f0eb"
    rounded: "{rounded.md}"
    padding: 32px
  panel:
    backgroundColor: "{colors.surface}"
  inverse-section:
    backgroundColor: "{colors.inverse}"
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
    textColor: "{colors.dark.muted}"
  button-primary-dark:
    backgroundColor: "{colors.dark.primary}"
    textColor: "{colors.dark.on-primary}"
  divider-dark:
    backgroundColor: "{colors.dark.border}"
  inverse-section-dark:
    backgroundColor: "{colors.dark.inverse}"
---

# Superhuman

## Overview

Superhuman has a light interface: near-black (#292827) text on warm off-white (#f7f5f2), with violet (#714cb6) for actions. Everything is set in Super Sans. There is a dark theme too in the style sheet, shown with a "dark" class.

Measured with StyleGrab on https://superhuman.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#f7f5f2):** warm off-white, the page itself, about 50 % of the page. The site calls it `--neutral-5`.
- **Surface (#e8e0ff):** pale violet, panels and cards that sit on the page, about 13 % of the page. The site calls it `--purple-10`.
- **Inverse (#421d24):** deep pink, sections that switch to the opposite tone, about 18 % of the page. The site calls it `--mulberry-100`.
- **Text (#292827):** near-black, headlines and running text. The site calls it `--neutral-90`.
- **Muted (#636360):** cool dark gray, secondary text, captions and labels.
- **Border (#e3e3e2):** very light gray, hairlines between areas.
- **Primary (#714cb6):** violet, the main button and other actions; text on it is #ffffff. The site calls it `--purple-60`.
- **Accent 1 (#281647):** deep violet, an accent for highlights and illustrations. The site calls it `--purple-100`.
- **Accent 2 (#d4c7ff):** muted violet, an accent for highlights and illustrations. The site calls it `--purple-20`.

### Dark theme

- **Background (#421d24):** deep pink.
- **Inverse (#dedbd5):** warm light gray.
- **Text (#ffffff):** white.
- **Muted (#ced9d9):** cool light gray.
- **Border (#67494e):** muted pink.
- **Primary (#c7b7f6):** violet.

Largest gradient on the page: `linear-gradient(to left bottom, rgba(168, 164, 216, 0.5), rgba(107, 165, 232, 0.5), rgba(176, 112, 192, 0.6), rgba(144, 136, 208, 0.5)), linear-gradient(rgb(124, 154, 211), rgb(49, 70, 130))`.

## Typography

- **Super Sans** for headings, body text and navigation, weights 360, 440, 500 and 600. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Super Sans | 64px | 440 | 0.96 | 0 | 32px |
| Section headline | Super Sans | 49px | 360 | 1.2 | -0.027em | 32px |
| Card headline | Super Sans | 25px | 360 | 1.2 | -0.027em | 20px |
| Small headline | Super Sans | 18.7px | 600 | 1.5 | 0 | same |
| Running text | Super Sans | 14px | 360 | 1.5 | 0 | same |
| Small text | Super Sans | 12px | 600 | 1.5 | 0 | same |
| Navigation | Super Sans | 16px | 360 | 1.2 | 0 | same |
| Buttons | Super Sans | 16px | 500 | 1 | 0 | same |

## Layout

- Side margin 32px on large screens, 16px on phones.
- Sections have 96px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 2px, 4px, 6px, 8px, 12px, 16px, 20px, 24px, 32px and 96px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 0 0 1px rgba(77, 77, 77, 0.04), 0 4px 8px -2px rgba(68, 68, 68, 0.06), 0 2px 4px rgba(77, 77, 77, 0.04), 0 1px 2px rgba(77, 77, 77, 0.04), 0 0 0 1px rgba(220, 220, 215, 0.2)`
- `inset 0 -1px 0 rgba(115, 115, 110, 0.2)`
- `0 1px 2px rgba(21, 21, 21, 0.24), 0 0 0 1px #353088`

## Shapes

- Buttons: 12px radius.
- Cards: 12px radius.
- Radii on the page: 8px, 12px, 16px and full.

## Motion

Links and buttons change state in `200ms ease`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #714cb6, text #ffffff, 12px radius, 52px high, 16px weight 500; on hover background #533192.
- **Second button:** background #1b1938, text #ffffff, 12px radius, 50px high, border 1px solid #373550, 16px weight 600; the page shows it on a picture.
- **Card:** background #f2f0eb, 12px radius, border 1px solid #eceae5, shadow `0 0 0 1px rgba(77, 77, 77, 0.04), 0 4px 8px -2px rgba(68, 68, 68, 0.06), 0 2px 4px rgba(77, 77, 77, 0.04), 0 1px 2px rgba(77, 77, 77, 0.04), 0 0 0 1px rgba(220, 220, 215, 0.2)`, 32px padding.
- **Navigation bar:** 67px high, background #ffffff, stays at the top while scrolling, bottom line 1px solid #e3e3e2.

## Do's and Don'ts

- Do keep #714cb6 for the main action on a screen.
- Do use the accents (#281647 and #d4c7ff) in small areas only.
- Don't set headlines in bold: the main headline has weight 440.
- Do round buttons by 12px, not more.
