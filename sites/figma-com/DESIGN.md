---
version: alpha
name: "Figma"
description: "Design system of figma.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  inverse: "#000000"
  text: "#000000"
  muted: "#757575"
  border: "#d6d6d6"
  primary: "#000000"
  on-primary: "#ffffff"
  dark:
    background: "#000000"
    inverse: "#ffffff"
    text: "#ffffff"
    muted: "#8a8a8a"
typography:
  display:
    fontFamily: Figma Sans
    fontSize: 72px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: -0.02em
  h2:
    fontFamily: Figma Sans
    fontSize: 30px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: -0.022em
  body:
    fontFamily: Figma Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.4
  small:
    fontFamily: Figma Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
  nav:
    fontFamily: Figma Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.45
  button:
    fontFamily: Figma Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.4
  phone:
    display:
      fontFamily: Figma Sans
      fontSize: 36px
      fontWeight: 400
      lineHeight: 1
    h2:
      fontFamily: Figma Sans
      fontSize: 24px
      fontWeight: 400
      lineHeight: 1.2
rounded:
  sm: 4px
  md: 8px
  full: 9999px
spacing:
  2xs: 4px
  xs: 6px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 20px
  2xl: 32px
  3xl: 40px
motion:
  state-change:
    duration: 180ms
    timingFunction: ease-out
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
    height: 78px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    height: 46px
    padding: 12px 22px
  button-secondary:
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    height: 46px
    padding: 12px 22px
  inverse-section:
    backgroundColor: "{colors.inverse}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
  page-dark:
    backgroundColor: "{colors.dark.background}"
    textColor: "{colors.dark.text}"
  panel-dark:
    textColor: "{colors.dark.muted}"
  inverse-section-dark:
    backgroundColor: "{colors.dark.inverse}"
---

# Figma

## Overview

Figma has a light interface: black (#000000) text on white (#ffffff). Actions are black (#000000), so color comes from pictures and small accents. Everything is set in Figma Sans. There is a dark theme too in the style sheet, shown with a "dark" class.

Measured with StyleGrab on https://www.figma.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 73 % of the page. The site calls it `--fig-theme-bg`.
- **Inverse (#000000):** black, sections that switch to the opposite tone, about 27 % of the page. The site calls it `--fig-theme-btn-primary-bg`.
- **Text (#000000):** black, headlines and running text. The site calls it `--fig-theme-fg`.
- **Muted (#757575):** gray, secondary text, captions and labels.
- **Border (#d6d6d6):** light gray, hairlines between areas.
- **Primary (#000000):** black, the main button and other actions; text on it is #ffffff. The site calls it `--fig-theme-btn-primary-bg`.

### Dark theme

- **Background (#000000):** black.
- **Inverse (#ffffff):** white.
- **Text (#ffffff):** white.
- **Muted (#8a8a8a):** gray.

Largest gradient on the page: `radial-gradient(circle at 20% 80%, rgba(77, 73, 252, 0.125) 0%, rgba(0, 0, 0, 0) 50%), radial-gradient(circle at 80% 20%, rgba(228, 255, 151, 0.082) 0%, rgba(0, 0, 0, 0) 50%), radial-gradient(circle at 40% 40%, rgba(77, 73, 252, 0.082) 0%, rgba(0, 0, 0, 0) 50%), none`.

## Typography

- **Figma Sans** for headings, body text and navigation, weights 320 and 400. Check its license before you use it.
- **Figma Mono** for small parts of the page, weight 400. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Figma Sans | 72px | 400 | 1 | -0.02em | 36px |
| Section headline | Figma Sans | 30px | 400 | 1.2 | -0.022em | 24px |
| Running text | Figma Sans | 16px | 400 | 1.4 | 0 | same |
| Small text | Figma Sans | 14px | 400 | 1.45 | 0 | same |
| Navigation | Figma Sans | 16px | 400 | 1.45 | 0 | same |
| Buttons | Figma Sans | 16px | 400 | 1.4 | 0 | same |

## Layout

- Sections have 80px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 2px, 4px, 6px, 8px, 12px, 16px, 20px, 24px, 32px, 40px and 80px.
- The layout changes at 480px, 960px, 1024px, 1280px, 1440px and 1920px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 24px 70px rgba(0, 0, 0, 0.1)`
- `0 1px 0 rgba(0, 0, 0, 0.16)`

## Shapes

- Buttons: 8px radius.
- Radii on the page: 4px, 8px and full.

## Motion

Links and buttons change state in `180ms ease-out`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #000000, text #ffffff, 8px radius, 46px high, 16px weight 400.
- **Second button:** no background, text #000000, 8px radius, 46px high, border 1px solid #d6d6d6, 16px weight 400.
- **Navigation bar:** 78px high, background #ffffff, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #000000 for the main action on a screen.
- Don't add further colors: the page gets by with the ones above.
- Don't set headlines in bold: the main headline has weight 400.
- Do tighten large headlines (-0.02em); leave running text at normal spacing.
- Do round buttons by 8px, not more.
