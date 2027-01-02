---
version: alpha
name: "Grammarly"
description: "Design system of grammarly.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  inverse: "#027e6f"
  text: "#1f243c"
  muted: "#545454"
  border: "#d9d9d9"
  primary: "#027e6f"
  on-primary: "#ffffff"
typography:
  display:
    fontFamily: Matter
    fontSize: 46px
    fontWeight: 670
    lineHeight: 1.09
    letterSpacing: -0.01em
  h2:
    fontFamily: Matter
    fontSize: 36px
    fontWeight: 670
    lineHeight: 1.11
    letterSpacing: -0.01em
  h4:
    fontFamily: Matter
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.2
  body:
    fontFamily: Glyph
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: Glyph
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.25
  nav:
    fontFamily: Matter
    fontSize: 46px
    fontWeight: 670
    lineHeight: 1.09
    letterSpacing: -0.01em
  button:
    fontFamily: Glyph
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.71
  phone:
    display:
      fontFamily: Matter
      fontSize: 30px
      fontWeight: 670
      lineHeight: 1.09
    h2:
      fontFamily: Matter
      fontSize: 28px
      fontWeight: 670
      lineHeight: 1.11
    body:
      fontFamily: Glyph
      fontSize: 18px
      fontWeight: 400
      lineHeight: 1.5
rounded:
  sm: 4px
  md: 6px
  lg: 8px
  xl: 10px
  full: 9999px
spacing:
  2xs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 40px
  3xl: 80px
  gutter: 80px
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
    backgroundColor: "{colors.background}"
    height: 65px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    height: 60px
    padding: 16px 24px
  button-primary-hover:
    backgroundColor: "#014c43"
  button-secondary:
    backgroundColor: "#1c1c1c"
    textColor: "#f5f5f5"
    rounded: "{rounded.md}"
    height: 60px
    padding: 16px 24px
  card:
    backgroundColor: "{colors.background}"
    rounded: "{rounded.lg}"
    padding: 32px
  inverse-section:
    backgroundColor: "{colors.inverse}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
---

# Grammarly

## Overview

Grammarly has a light interface: deep indigo (#1f243c) text on white (#ffffff), with teal (#027e6f) for actions. Headlines are set in Matter, running text in Glyph.

Measured with StyleGrab on https://www.grammarly.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 88 % of the page. The site calls it `--white`.
- **Inverse (#027e6f):** teal, sections that switch to the opposite tone, about 11 % of the page. The site calls it `--color-background-brand-default`.
- **Text (#1f243c):** deep indigo, headlines and running text.
- **Muted (#545454):** dark gray, secondary text, captions and labels. The site calls it `--color-text-business-default`.
- **Border (#d9d9d9):** light gray, hairlines between areas. The site calls it `--color-border-base-subdued`.
- **Primary (#027e6f):** teal, the main button and other actions; text on it is #ffffff. The site calls it `--color-logo-grammarly-primary`.

Largest gradient on the page: `linear-gradient(to right, rgb(255, 255, 255), rgba(0, 0, 0, 0))`.

## Typography

- **Glyph** for body text, weights 400, 600 and 700. Check its license before you use it.
- **Matter** for headings and navigation, weights 600 and 670. It is sold by Displaay. Without a license use DM Sans, which is free on Google Fonts and looks similar.
- **Inter** for small parts of the page, weight 400. It is free on Google Fonts.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Matter | 46px | 670 | 1.09 | -0.01em | 30px |
| Section headline | Matter | 36px | 670 | 1.11 | -0.01em | 28px |
| Small headline | Matter | 20px | 600 | 1.2 | 0 | same |
| Running text | Glyph | 20px | 400 | 1.5 | 0 | 18px |
| Small text | Glyph | 14px | 400 | 1.25 | 0 | same |
| Navigation | Matter | 46px | 670 | 1.09 | -0.01em | same |
| Buttons | Glyph | 14px | 400 | 1.71 | 0 | same |

## Layout

- Side margin 80px on large screens, 16px on phones.
- Sections have 96px of space above and below.
- Distances follow a 8px grid.
- Most used distances: 4px, 8px, 12px, 14px, 16px, 24px, 32px, 40px, 48px, 80px and 96px.

## Elevation & Depth

The design is flat: no drop shadows. Areas are separated by hairlines in #d9d9d9.

## Shapes

- Buttons: 6px radius.
- Cards: 8px radius.
- Radii on the page: 4px, 6px, 8px, 10px and full.

## Motion

Links and buttons change state in `200ms ease`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #027e6f, text #ffffff, 6px radius, 60px high, 14px weight 400; on hover background #014c43.
- **Second button:** background #1c1c1c, text #f5f5f5, 6px radius, 60px high, 14px weight 400.
- **Card:** background #ffffff, 8px radius, 32px padding.
- **Navigation bar:** 65px high, background #ffffff, stays at the top while scrolling, bottom line 1px solid #d9d9d9.

## Do's and Don'ts

- Do keep #027e6f for the main action on a screen.
- Don't add further colors: the page gets by with the ones above.
- Do keep headlines heavy (weight 670).
- Don't add drop shadows.
- Do round buttons by 6px, not more.
