---
version: alpha
name: "Deel"
description: "Design system of deel.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#f7f5f2"
  inverse: "#1b1b1b"
  text: "#1b1b1b"
  muted: "#5f5f5f"
  border: "#dbd7d1"
  primary: "#1b1b1b"
  on-primary: "#ffffff"
  accent-1: "#201547"
  accent-2: "#ffe27c"
  accent-3: "#452995"
typography:
  display:
    fontFamily: Bagoss Condensed
    fontSize: 59.8px
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: -0.003em
  h2:
    fontFamily: Bagoss Condensed
    fontSize: 44px
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: -0.005em
  h3:
    fontFamily: Bagoss Condensed
    fontSize: 24px
    fontWeight: 500
    lineHeight: 1.15
  h4:
    fontFamily: Bagoss Condensed
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.15
  body:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: -0.005em
  small:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.7
  nav:
    fontFamily: Bagoss Standard
    fontSize: 15px
    fontWeight: 500
    lineHeight: 1.6
    letterSpacing: 0.025em
  button:
    fontFamily: Bagoss Standard
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.7
    letterSpacing: 0.015em
  phone:
    display:
      fontFamily: Bagoss Condensed
      fontSize: 38px
      fontWeight: 500
      lineHeight: 1.05
    h2:
      fontFamily: Bagoss Condensed
      fontSize: 28px
      fontWeight: 500
      lineHeight: 1.05
    h3:
      fontFamily: Bagoss Condensed
      fontSize: 20px
      fontWeight: 500
      lineHeight: 1.15
    body:
      fontFamily: Inter
      fontSize: 14px
      fontWeight: 400
      lineHeight: 1.7
rounded:
  sm: 4px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
spacing:
  2xs: 4px
  xs: 6px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 20px
  2xl: 32px
  3xl: 48px
  gutter: 64px
motion:
  state-change:
    duration: 100ms
    timingFunction: ease-in-out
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
    height: 148px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 40px
    padding: 8px 16px
  button-primary-hover:
    backgroundColor: "#4e4e4e"
  button-secondary:
    textColor: "{colors.text}"
    rounded: "{rounded.full}"
    height: 40px
    padding: 8px 16px
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.lg}"
    padding: 24px
  input:
    backgroundColor: "{colors.background}"
    textColor: "#000000"
    rounded: "{rounded.full}"
    height: 60px
    padding: 0 24px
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
  highlight-3:
    backgroundColor: "{colors.accent-3}"
---

# Deel

## Overview

Deel has a light interface: near-black (#1b1b1b) text on white (#ffffff). Actions are near-black (#1b1b1b), so color comes from pictures and small accents. Headlines are set in Bagoss Condensed, running text in Inter.

Measured with StyleGrab on https://www.deel.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 43 % of the page. The site calls it `--color-white`.
- **Surface (#f7f5f2):** warm off-white, panels and cards that sit on the page, about 5 % of the page. The site calls it `--color-surface-latte-light`.
- **Inverse (#1b1b1b):** near-black, sections that switch to the opposite tone, about 37 % of the page. The site calls it `--color-surface-dark`.
- **Text (#1b1b1b):** near-black, headlines and running text. The site calls it `--color-primary`.
- **Muted (#5f5f5f):** dark gray, secondary text, captions and labels.
- **Border (#dbd7d1):** warm light gray, hairlines between areas.
- **Primary (#1b1b1b):** near-black, the main button and other actions; text on it is #ffffff. The site calls it `--color-primary`.
- **Accent 1 (#201547):** deep violet, an accent for highlights and illustrations. The site calls it `--color-purple-950`.
- **Accent 2 (#ffe27c):** yellow, an accent for highlights and illustrations. The site calls it `--color-cornbread-300`.
- **Accent 3 (#452995):** deep violet, an accent for highlights and illustrations. The site calls it `--color-purple-825`.

Largest gradient on the page: `linear-gradient(118deg, rgba(89, 56, 183, 0) 48.33%, rgb(89, 56, 183) 92.96%), none`.

## Typography

- **Inter** for body text, weights 400, 500, 560, 600 and 700. It is free on Google Fonts.
- **Bagoss Condensed** for headings, weights 400 and 500. Check its license before you use it.
- **Bagoss Standard** for navigation, weight 500. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Bagoss Condensed | 59.8px | 500 | 1.05 | -0.003em | 38px |
| Section headline | Bagoss Condensed | 44px | 500 | 1.05 | -0.005em | 28px |
| Card headline | Bagoss Condensed | 24px | 500 | 1.15 | 0 | 20px |
| Small headline | Bagoss Condensed | 16px | 500 | 1.15 | 0 | same |
| Running text | Inter | 16px | 400 | 1.7 | -0.005em | 14px |
| Small text | Inter | 14px | 400 | 1.7 | 0 | same |
| Navigation | Bagoss Standard | 15px | 500 | 1.6 | 0.025em | same |
| Buttons | Bagoss Standard | 14px | 500 | 1.7 | 0.015em | same |

## Layout

- Side margin 64px on large screens, 24px on phones.
- Sections have 80px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 2px, 4px, 6px, 8px, 12px, 16px, 20px, 24px, 32px, 48px and 64px.
- The layout changes at 430px, 599px, 768px, 959px, 1024px and 1280px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 2px 8px rgba(27, 27, 27, 0.04), 0 8px 16px rgba(27, 27, 27, 0.04)`
- `0 1.2px 19.2px rgba(27, 27, 27, 0.05), 0 9.6px 19.2px rgba(27, 27, 27, 0.16)`
- `0 16px 32px rgba(27, 27, 27, 0.16), 0 2px 32px rgba(27, 27, 27, 0.05)`

## Shapes

- Buttons: fully rounded.
- Cards: 16px radius.
- Text fields: fully rounded.
- Radii on the page: 4px, 12px, 16px, 24px and full.

## Motion

Links and buttons change state in `100ms ease-in-out`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #1b1b1b, text #ffffff, fully rounded, 40px high, 14px weight 500; on hover background #4e4e4e.
- **Second button:** no background, text #1b1b1b, fully rounded, 40px high, border 2px solid #dbdbdb, 14px weight 500.
- **Card:** background #f7f5f2, 16px radius, 24px padding.
- **Text field:** background #ffffff, fully rounded, 60px high, border 2px solid #dbdbdb.
- **Navigation bar:** 148px high, background #ffffff, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #1b1b1b for the main action on a screen.
- Do use the accents (#201547, #ffe27c and #452995) in small areas only.
- Do keep headlines at weight 500, not bolder.
- Do make buttons fully rounded.
- Don't copy this one: placeholder in a field (#979797 on #ffffff) has a contrast of 2.92 : 1, below the 4.5 : 1 that WCAG AA asks for small text; #767676 would pass.
