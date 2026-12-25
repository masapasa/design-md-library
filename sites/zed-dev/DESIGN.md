---
version: alpha
name: "Zed"
description: "Design system of zed.dev, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#f5f5f3"
  surface: "#fafaf9"
  inverse: "#0d0e11"
  text: "#242529"
  heading: "#000000"
  muted: "#393b43"
  border: "#cbcdd3"
  primary: "#1348dc"
  on-primary: "#ffffff"
  accent-1: "#3882b7"
  accent-2: "#5b79e3"
  accent-3: "#a449ab"
  accent-4: "#d3604f"
  dark:
    background: "#101115"
    surface: "#131519"
    text: "#dee0e2"
    heading: "#ffffff"
    muted: "#a8abb5"
    border: "#1b1d21"
    primary: "#8ec5ff"
    on-primary: "#111111"
typography:
  display:
    fontFamily: IBM Plex Serif
    fontSize: 44.8px
    fontWeight: 340
    lineHeight: 1.2
    letterSpacing: -0.02em
  h2:
    fontFamily: IBM Plex Serif
    fontSize: 25.6px
    fontWeight: 390
    lineHeight: 1.25
  h3:
    fontFamily: IBM Plex Serif
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.38
  body:
    fontFamily: Writer
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: IBM Plex Sans
    fontSize: 11px
    fontWeight: 400
    lineHeight: 1.63
  nav:
    fontFamily: Writer
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.43
    letterSpacing: -0.025em
  button:
    fontFamily: Writer
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.43
    letterSpacing: -0.025em
  code:
    fontFamily: Zed Mono
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.67
  phone:
    display:
      fontFamily: IBM Plex Serif
      fontSize: 41.8px
      fontWeight: 340
      lineHeight: 1.2
rounded:
  none: 0px
  xs: 2px
  sm: 4px
  md: 6px
  lg: 9px
  xl: 12px
spacing:
  2xs: 4px
  xs: 6px
  sm: 8px
  md: 10px
  lg: 14px
  xl: 24px
  2xl: 32px
  3xl: 48px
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
    backgroundColor: "#f4f4f2"
    height: 57px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "#f3e7e3"
    textColor: "#62291f"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    height: 32px
    padding: 0 10px
  button-secondary:
    backgroundColor: "#e5ecf4"
    textColor: "#1c398e"
    rounded: "{rounded.sm}"
    height: 32px
    padding: 0 10px
  card:
    backgroundColor: "#fbfbfa"
    rounded: "{rounded.sm}"
    padding: 10px
  input:
    backgroundColor: "#fafafa"
    textColor: "{colors.text}"
    rounded: "{rounded.none}"
    height: 62px
    padding: 0 4px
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
  highlight-4:
    backgroundColor: "{colors.accent-4}"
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
  heading-dark:
    textColor: "{colors.dark.heading}"
---

# Zed

## Overview

Zed has a light interface: cool near-black (#242529) text on very light gray (#f5f5f3), with vivid blue (#1348dc) for actions. Headlines are set in IBM Plex Serif, running text in Writer. There is a dark theme too, which follows the visitor's system setting.

Measured with StyleGrab on https://zed.dev/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#f5f5f3):** very light gray, the page itself.
- **Surface (#fafaf9):** off-white, panels and cards that sit on the page, about 42 % of the page.
- **Inverse (#0d0e11):** cool near-black, sections that switch to the opposite tone, about 4 % of the page.
- **Text (#242529):** cool near-black, headlines and running text.
- **Heading (#000000):** black, headlines. The site calls it `--color-black`.
- **Muted (#393b43):** cool near-black, secondary text, captions and labels.
- **Border (#cbcdd3):** cool light gray, hairlines between areas.
- **Primary (#1348dc):** vivid blue, links and other actions; text on it is #ffffff. The site calls it `--color-accent-blue`.
- **Accent 1 (#3882b7):** blue, an accent for highlights and illustrations.
- **Accent 2 (#5b79e3):** blue, an accent for highlights and illustrations.
- **Accent 3 (#a449ab):** vivid magenta, an accent for highlights and illustrations.
- **Accent 4 (#d3604f):** red, an accent for highlights and illustrations.

### Dark theme

- **Background (#101115):** cool near-black.
- **Surface (#131519):** cool near-black.
- **Text (#dee0e2):** very light gray.
- **Heading (#ffffff):** white.
- **Muted (#a8abb5):** cool gray.
- **Border (#1b1d21):** cool near-black.
- **Primary (#8ec5ff):** blue.

Largest gradient on the page: `linear-gradient(oklab(0.931997 -0.0079751 -0.0309696 / 0.1) 0%, oklab(0.965994 0.0000397446 0.0023024 / 0.4) 50%, rgba(0, 0, 0, 0) 100%)`.

## Typography

- **IBM Plex Sans** for small parts of the page, weight 400. It is free on Google Fonts.
- **Writer** for body text and navigation, weight 400. Check its license before you use it.
- **Zed Mono** for code, weight 400. Check its license before you use it.
- **IBM Plex Serif** for headings, weights 340, 390 and 400. It is free on Google Fonts.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | IBM Plex Serif | 44.8px | 340 | 1.2 | -0.02em | 41.8px |
| Section headline | IBM Plex Serif | 25.6px | 390 | 1.25 | 0 | same |
| Card headline | IBM Plex Serif | 15px | 400 | 1.38 | 0 | same |
| Running text | Writer | 13px | 400 | 1.5 | 0 | same |
| Small text | IBM Plex Sans | 11px | 400 | 1.63 | 0 | same |
| Navigation | Writer | 14px | 400 | 1.43 | -0.025em | same |
| Buttons | Writer | 14px | 400 | 1.43 | -0.025em | same |
| Code | Zed Mono | 12px | 400 | 1.67 | 0 | same |

## Layout

- Most used distances: 2px, 4px, 6px, 8px, 10px, 12px, 14px, 16px, 24px, 32px and 48px.
- The layout changes at 640px, 768px, 820px, 1024px, 1280px and 1536px.

## Elevation & Depth

Shadows in use, strongest first:

- `inset 0 -2px 0 rgba(121, 126, 134, 0.05)`
- `inset 0 -2px 0 rgba(111, 123, 144, 0.1)`
- `0 25px 50px -12px rgba(115, 120, 135, 0.2)`

## Shapes

- Buttons: 4px radius.
- Cards: 4px radius.
- Text fields: square.
- Radii on the page: 2px, 4px, 6px, 9px and 12px.

## Components

- **Main button:** background #f3e7e3, text #62291f, 4px radius, 32px high, border 1px solid #ebbeb5, 14px weight 400.
- **Second button:** background #e5ecf4, text #1c398e, 4px radius, 32px high, border 1px solid #b6d1f7, 14px weight 400.
- **Card:** background #fbfbfa, 4px radius, border 1px solid #cbcdd3, shadow `inset 0 -2px 0 rgba(111, 123, 144, 0.1)`, 10px padding.
- **Text field:** background #fafafa, square, 62px high, border 1px solid #c9c9ca.
- **Navigation bar:** 57px high, background #f4f4f2, stays at the top while scrolling, bottom line 1px solid #e1e2e6.

## Do's and Don'ts

- Do keep #1348dc for the main action on a screen.
- Do use the accents (#3882b7, #5b79e3, #a449ab and #d3604f) in small areas only.
- Don't set headlines in bold: the main headline has weight 340.
- Do tighten large headlines (-0.02em); leave running text at normal spacing.
- Do round buttons by 4px, not more.
- Don't copy this one: placeholder in a field (#7e8086 on #fafafa) has a contrast of 3.78 : 1, below the 4.5 : 1 that WCAG AA asks for small text; #717379 would pass.
