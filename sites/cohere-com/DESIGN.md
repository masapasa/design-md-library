---
version: alpha
name: "Cohere"
description: "Design system of cohere.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#f0eee9"
  inverse: "#17171c"
  text: "#17171c"
  heading: "#212121"
  muted: "#73738a"
  border: "#e5e7eb"
  primary: "#17171c"
  on-primary: "#ffffff"
typography:
  display:
    fontFamily: Cohere Text
    fontSize: 96px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: -0.02em
  h2:
    fontFamily: Cohere Text
    fontSize: 60px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: -0.02em
  h3:
    fontFamily: Unica77
    fontSize: 48px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: -0.01em
  h4:
    fontFamily: Unica77
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: -0.01em
  body:
    fontFamily: Unica77
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.4
  small:
    fontFamily: Unica77
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.4
  nav:
    fontFamily: Unica77
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.4
  button:
    fontFamily: Unica77
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.4
  phone:
    display:
      fontFamily: Cohere Text
      fontSize: 60px
      fontWeight: 400
      lineHeight: 1
    h2:
      fontFamily: Cohere Text
      fontSize: 28px
      fontWeight: 400
      lineHeight: 1
    h3:
      fontFamily: Unica77
      fontSize: 20px
      fontWeight: 400
      lineHeight: 1.2
    body:
      fontFamily: Unica77
      fontSize: 16px
      fontWeight: 400
      lineHeight: 1.4
rounded:
  sm: 8px
  md: 20px
  lg: 22px
  full: 9999px
spacing:
  2xs: 4px
  xs: 6px
  sm: 8px
  md: 10px
  lg: 16px
  xl: 20px
  2xl: 32px
  3xl: 40px
  gutter: 40px
motion:
  state-change:
    duration: 300ms
    timingFunction: ease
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
    typography: "{typography.small}"
  navigation:
    backgroundColor: "{colors.background}"
    height: 60px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 36px
    padding: 0 16px
  button-secondary:
    textColor: "{colors.text}"
    rounded: "{rounded.full}"
    height: 51px
    padding: 12px 24px
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.lg}"
    padding: 16px
  panel:
    backgroundColor: "{colors.surface}"
  inverse-section:
    backgroundColor: "{colors.inverse}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
---

# Cohere

## Overview

Cohere has a light interface: cool near-black (#17171c) text on white (#ffffff). Actions are cool near-black (#17171c), so color comes from pictures and small accents. Headlines are set in Cohere Text, running text in Unica77.

Measured with StyleGrab on https://cohere.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 47 % of the page. The site calls it `--tw-ring-offset-color`.
- **Surface (#f0eee9):** warm very light gray, panels and cards that sit on the page, about 16 % of the page.
- **Inverse (#17171c):** cool near-black, sections that switch to the opposite tone, about 12 % of the page.
- **Text (#17171c):** cool near-black, headlines and running text.
- **Heading (#212121):** near-black, headlines. The site calls it `--volcanic`.
- **Muted (#73738a):** muted indigo, secondary text, captions and labels.
- **Border (#e5e7eb):** cool very light gray, hairlines between areas.
- **Primary (#17171c):** cool near-black, the main button and other actions; text on it is #ffffff.

Largest gradient on the page: `linear-gradient(to right, rgb(255, 119, 89), rgb(118, 112, 197), rgb(76, 110, 230))`.

## Typography

- **Unica77** for headings, body text and navigation, weights 400 and 500. It is sold by Lineto. Without a license use Inter, which is free on Google Fonts and looks similar.
- **Cohere Mono** for small parts of the page, weight 400. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Cohere Text | 96px | 400 | 1 | -0.02em | 60px |
| Section headline | Cohere Text | 60px | 400 | 1 | -0.02em | 28px |
| Card headline | Unica77 | 48px | 400 | 1.2 | -0.01em | 20px |
| Small headline | Unica77 | 32px | 400 | 1.2 | -0.01em | same |
| Running text | Unica77 | 18px | 400 | 1.4 | 0 | 16px |
| Small text | Unica77 | 14px | 400 | 1.4 | 0 | same |
| Navigation | Unica77 | 14px | 400 | 1.4 | 0 | same |
| Buttons | Unica77 | 14px | 400 | 1.4 | 0 | same |

## Layout

- Side margin 40px on large screens, 16px on phones.
- Sections have 80px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 4px, 6px, 8px, 10px, 12px, 16px, 20px, 24px, 32px, 36px and 40px.
- The layout changes at 336px, 640px, 768px, 1024px, 1440px and 1536px.

## Elevation & Depth

The design is flat: no drop shadows. Areas are separated by hairlines in #e5e7eb.

## Shapes

- Buttons: fully rounded.
- Cards: 22px radius.
- Radii on the page: 8px, 20px, 22px and full.

## Motion

Links and buttons change state in `300ms ease`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #17171c, text #ffffff, fully rounded, 36px high, 14px weight 400.
- **Second button:** no background, text #17171c, fully rounded, 51px high, border 1px solid #17171c, 18px weight 400.
- **Card:** background #f0eee9, 22px radius, 16px padding.
- **Navigation bar:** 60px high, background #ffffff, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #17171c for the main action on a screen.
- Don't add further colors: the page gets by with the ones above.
- Don't set headlines in bold: the main headline has weight 400.
- Do tighten large headlines (-0.02em); leave running text at normal spacing.
- Don't add drop shadows.
- Do make buttons fully rounded.
