---
version: alpha
name: "Next.js"
description: "Design system of nextjs.org, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#fafafa"
  text: "#171717"
  muted: "#4d4d4d"
  border: "#e6e6e6"
  primary: "#0057ff"
  on-primary: "#ffffff"
  dark:
    background: "#000000"
    text: "#ededed"
    muted: "#a1a1a1"
    border: "#292929"
    primary: "#0057ff"
    on-primary: "#ffffff"
typography:
  display:
    fontFamily: Geist
    fontSize: 64px
    fontWeight: 450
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
    fontSize: 40px
    fontWeight: 450
    lineHeight: 1.2
    letterSpacing: -0.06em
  body:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.43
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
  code:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.7
  phone:
    display:
      fontFamily: Geist
      fontSize: 40px
      fontWeight: 450
      lineHeight: 1
    h2:
      fontFamily: Geist
      fontSize: 32px
      fontWeight: 450
      lineHeight: 1
rounded:
  none: 0px
  sm: 2px
  md: 4px
  lg: 6px
  full: 9999px
spacing:
  2xs: 4px
  xs: 6px
  sm: 8px
  md: 10px
  lg: 16px
  xl: 24px
  2xl: 32px
  3xl: 40px
  gutter: 24px
motion:
  state-change:
    duration: 150ms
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
    rounded: "{rounded.lg}"
    height: 32px
    padding: 0 14px
  card:
    backgroundColor: "{colors.background}"
    rounded: "{rounded.sm}"
    padding: 24px
  input:
    backgroundColor: "#ffffff"
    textColor: "#000000"
    rounded: "{rounded.none}"
    height: 32px
    padding: 0 12px
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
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
---

# Next.js

## Overview

Next.js has a light interface: near-black (#171717) text on off-white (#fafafa), with vivid blue (#0057ff) for actions. Everything is set in Geist. There is a dark theme too, which follows the visitor's system setting.

Measured with StyleGrab on https://nextjs.org/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#fafafa):** off-white, the page itself, about 98 % of the page. The site calls it `--ds-background-200`.
- **Text (#171717):** near-black, headlines and running text. The site calls it `--shiki-color-text`.
- **Muted (#4d4d4d):** dark gray, secondary text, captions and labels. The site calls it `--ds-gray-900`.
- **Border (#e6e6e6):** very light gray, hairlines between areas. The site calls it `--ds-gray-300`.
- **Primary (#0057ff):** vivid blue, the main button and other actions; text on it is #ffffff. The site calls it `--color-next-blue`.

### Dark theme

- **Background (#000000):** black.
- **Text (#ededed):** very light gray.
- **Muted (#a1a1a1):** gray.
- **Border (#292929):** near-black.
- **Primary (#0057ff):** vivid blue.

Largest gradient on the page: `linear-gradient(in srgb, color(srgb 0.98 0.98 0.98 / 0), color(srgb 0.98 0.98 0.98 / 0.57) 50%, rgb(250, 250, 250) 88%)`.

## Typography

- **Geist** for headings, body text, code and navigation, weights 400, 450, 500, 550 and 600. It is free on Google Fonts.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Geist | 64px | 450 | 1 | -0.06em | 40px |
| Section headline | Geist | 56px | 450 | 1 | -0.06em | 32px |
| Card headline | Geist | 40px | 450 | 1.2 | -0.06em | same |
| Running text | Geist | 16px | 400 | 1.5 | 0 | same |
| Small text | Geist | 14px | 400 | 1.43 | 0 | same |
| Navigation | Geist | 14px | 400 | 1.43 | 0 | same |
| Buttons | Geist | 16px | 500 | 1.5 | 0 | same |
| Code | Geist | 12px | 400 | 1.7 | 0 | same |

## Layout

- Side margin 24px.
- Sections have 144px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 4px, 6px, 8px, 10px, 12px, 16px, 24px, 32px, 40px, 72px and 144px.
- The layout changes at 401px, 601px, 740px, 768px, 961px and 1200px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 0 0 1px rgba(0, 0, 0, 0.08), 0 2px 2px rgba(0, 0, 0, 0.04), 0 0 0 1px #fafafa`

## Shapes

- Buttons: fully rounded.
- Cards: 2px radius.
- Text fields: square.
- Radii on the page: 2px, 4px, 6px and full.

## Motion

Links and buttons change state in `150ms cubic-bezier(0.4, 0, 0.2, 1)`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #0057ff, text #ffffff, fully rounded, 40px high, 16px weight 500.
- **Second button:** no background, text #171717, 6px radius, 32px high, border 1px solid #ebebeb, 14px weight 400.
- **Card:** background #fafafa, 2px radius, border 1px solid #e6e6e6, 24px padding.
- **Text field:** background #ffffff, square, 32px high.
- **Navigation bar:** 64px high, background #fafafa, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #0057ff for the main action on a screen.
- Don't add further colors: the page gets by with the ones above.
- Don't set headlines in bold: the main headline has weight 450.
- Do tighten large headlines (-0.06em); leave running text at normal spacing.
- Do make buttons fully rounded.
- Don't copy this one: placeholder in a field (#8f8f8f on #ffffff) has a contrast of 3.23 : 1, below the 4.5 : 1 that WCAG AA asks for small text; #767676 would pass.
