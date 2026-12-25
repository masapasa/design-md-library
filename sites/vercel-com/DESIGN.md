---
version: alpha
name: "Vercel"
description: "Design system of vercel.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#fafafa"
  surface: "#ffffff"
  text: "#171717"
  muted: "#4d4d4d"
  border: "#e6e6e6"
  primary: "#171717"
  on-primary: "#ffffff"
  dark:
    background: "#000000"
    surface: "#0a0a0a"
    text: "#ededed"
    muted: "#a1a1a1"
    border: "#2e2e2e"
    primary: "#ededed"
    on-primary: "#0a0a0a"
typography:
  display:
    fontFamily: Geist
    fontSize: 64px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: -0.06em
  h2:
    fontFamily: Geist
    fontSize: 56px
    fontWeight: 450
    lineHeight: 1
    letterSpacing: -0.06em
  h3:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: 450
    lineHeight: 1.33
    letterSpacing: -0.04em
  body:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.43
  small:
    fontFamily: Geist
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.38
  nav:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.43
  button:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.5
  phone:
    display:
      fontFamily: Geist
      fontSize: 48px
      fontWeight: 400
      lineHeight: 1
    h2:
      fontFamily: Geist
      fontSize: 32px
      fontWeight: 450
      lineHeight: 1
rounded:
  sm: 6px
  md: 8px
  lg: 20px
  full: 9999px
spacing:
  xs: 4px
  sm: 6px
  md: 8px
  lg: 10px
  xl: 16px
  2xl: 20px
  3xl: 40px
  gutter: 24px
motion:
  state-change:
    duration: 100ms
    timingFunction: cubic-bezier(0.4, 0, 0.2, 1)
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
    height: 64px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 40px
    padding: 0 12px
  button-secondary:
    textColor: "{colors.text}"
    rounded: "{rounded.full}"
    height: 40px
    padding: 0 12px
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
  button-primary-dark:
    backgroundColor: "{colors.dark.primary}"
    textColor: "{colors.dark.on-primary}"
  divider-dark:
    backgroundColor: "{colors.dark.border}"
---

# Vercel

## Overview

Vercel has a light interface: near-black (#171717) text on off-white (#fafafa). Actions are near-black (#171717), so color comes from pictures and small accents. Everything is set in Geist. There is a dark theme too, which follows the visitor's system setting.

Measured with StyleGrab on https://vercel.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#fafafa):** off-white, the page itself, about 98 % of the page. The site calls it `--ds-background-200`.
- **Surface (#ffffff):** white, panels and cards that sit on the page, about 1 % of the page. The site calls it `--ds-white`.
- **Text (#171717):** near-black, headlines and running text. The site calls it `--ds-gray-1000`.
- **Muted (#4d4d4d):** dark gray, secondary text, captions and labels. The site calls it `--ds-gray-900`.
- **Border (#e6e6e6):** very light gray, hairlines between areas. The site calls it `--ds-gray-300`.
- **Primary (#171717):** near-black, the main button and other actions; text on it is #ffffff. The site calls it `--ds-gray-1000`.

### Dark theme

- **Background (#000000):** black.
- **Surface (#0a0a0a):** near-black.
- **Text (#ededed):** very light gray.
- **Muted (#a1a1a1):** gray.
- **Border (#2e2e2e):** near-black.
- **Primary (#ededed):** very light gray.

Largest gradient on the page: `linear-gradient(to top in oklab, rgb(250, 250, 250) 0%, rgba(0, 0, 0, 0) 100%)`.

## Typography

- **Geist** for headings, body text and navigation, weights 400, 450 and 500. It is free on Google Fonts.
- **Geist Mono** for small parts of the page, weights 400 and 500. It is free on Google Fonts.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Geist | 64px | 400 | 1 | -0.06em | 48px |
| Section headline | Geist | 56px | 450 | 1 | -0.06em | 32px |
| Card headline | Geist | 24px | 450 | 1.33 | -0.04em | same |
| Running text | Geist | 14px | 400 | 1.43 | 0 | same |
| Small text | Geist | 13px | 400 | 1.38 | 0 | same |
| Navigation | Geist | 14px | 400 | 1.43 | 0 | same |
| Buttons | Geist | 16px | 500 | 1.5 | 0 | same |

## Layout

- Side margin 24px.
- Sections have 40px of space above and below.
- Most used distances: 2px, 4px, 6px, 8px, 10px, 12px, 16px, 20px, 24px, 40px and 44px.
- The layout changes at 401px, 600px, 601px, 960px, 961px and 1200px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 0 0 1px rgba(0, 0, 0, 0.08), 0 2px 2px rgba(0, 0, 0, 0.04), 0 0 0 1px #fafafa`
- `inset 0 1px 2px rgba(0, 0, 0, 0.18), inset 0 0 24px rgba(0, 0, 0, 0.14)`

## Shapes

- Buttons: fully rounded.
- Radii on the page: 6px, 8px, 20px and full.

## Motion

Links and buttons change state in `100ms cubic-bezier(0.4, 0, 0.2, 1)`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #171717, text #ffffff, fully rounded, 40px high, 16px weight 500.
- **Second button:** no background, text #171717, fully rounded, 40px high, border 1px solid #ebebeb, 16px weight 500.
- **Navigation bar:** 64px high, background #fafafa, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #171717 for the main action on a screen.
- Don't add further colors: the page gets by with the ones above.
- Don't set headlines in bold: the main headline has weight 400.
- Do tighten large headlines (-0.06em); leave running text at normal spacing.
- Do make buttons fully rounded.
