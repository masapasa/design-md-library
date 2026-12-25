---
version: alpha
name: "Mailchimp"
description: "Design system of mailchimp.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#f5f5f5"
  surface: "#ffffff"
  inverse: "#1a1710"
  text: "#231e15"
  muted: "#6d6963"
  border: "#ffffff"
  primary: "#ffe01b"
  on-primary: "#231e15"
  link: "#004e56"
  accent-1: "#e7b75f"
  accent-2: "#ac8949"
typography:
  display:
    fontFamily: Means
    fontSize: 64px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: -0.019em
  h2:
    fontFamily: Means
    fontSize: 40px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: -0.012em
  h3:
    fontFamily: Tally
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: Tally
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.44
  small:
    fontFamily: Tally
    fontSize: 11px
    fontWeight: 400
    lineHeight: 1.45
  nav:
    fontFamily: Tally
    fontSize: 13px
    fontWeight: 700
    lineHeight: 1.1
  button:
    fontFamily: Tally
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.6
  phone:
    display:
      fontFamily: Means
      fontSize: 36px
      fontWeight: 400
      lineHeight: 1.2
    h2:
      fontFamily: Means
      fontSize: 29.3px
      fontWeight: 400
      lineHeight: 1
rounded:
  xs: 4px
  sm: 10px
  md: 16px
  lg: 24px
  xl: 26px
  full: 9999px
spacing:
  2xs: 5px
  xs: 8px
  sm: 10px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 40px
  3xl: 80px
  gutter: 16px
  container: 1280px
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
  link:
    textColor: "{colors.link}"
  navigation:
    backgroundColor: "{colors.background}"
    height: 68px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 48px
    padding: 12px 24px
  button-secondary:
    backgroundColor: "{colors.text}"
    textColor: "{colors.surface}"
    rounded: "{rounded.full}"
    height: 44px
    padding: 12px 24px
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: 16px
  input:
    backgroundColor: "{colors.surface}"
    textColor: "#000000"
    rounded: "{rounded.sm}"
    height: 47px
    padding: 0 16px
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
---

# Mailchimp

## Overview

Mailchimp has a light interface: warm near-black (#231e15) text on off-white (#f5f5f5), with vivid yellow (#ffe01b) for actions. Headlines are set in Means, running text in Tally.

Measured with StyleGrab on https://mailchimp.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#f5f5f5):** off-white, the page itself, about 43 % of the page.
- **Surface (#ffffff):** white, panels and cards that sit on the page, about 18 % of the page.
- **Inverse (#1a1710):** warm near-black, sections that switch to the opposite tone, about 8 % of the page.
- **Text (#231e15):** warm near-black, headlines and running text. The site calls it `--copy-color`.
- **Muted (#6d6963):** warm dark gray, secondary text, captions and labels.
- **Border (#ffffff):** white, hairlines between areas.
- **Primary (#ffe01b):** vivid yellow, the main button and other actions; text on it is #231e15. The site calls it `--cta-background-color`.
- **Link (#004e56):** deep cyan, links in running text.
- **Accent 1 (#e7b75f):** amber, an accent for highlights and illustrations.
- **Accent 2 (#ac8949):** amber, an accent for highlights and illustrations.

## Typography

- **Tally** for body text and navigation, weights 400, 500, 600 and 700. Check its license before you use it.
- **Means** for headings, weight 400. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Means | 64px | 400 | 1.2 | -0.019em | 36px |
| Section headline | Means | 40px | 400 | 1 | -0.012em | 29.3px |
| Card headline | Tally | 16px | 400 | 1.5 | 0 | same |
| Running text | Tally | 14px | 400 | 1.44 | 0 | same |
| Small text | Tally | 11px | 400 | 1.45 | 0 | same |
| Navigation | Tally | 13px | 700 | 1.1 | 0 | same |
| Buttons | Tally | 15px | 600 | 1.6 | 0 | same |

## Layout

- Content is at most 1280px wide and centered.
- Side margin 16px on large screens, 30px on phones.
- Sections have 80px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 2px, 3px, 5px, 8px, 10px, 12px, 16px, 24px, 32px, 40px and 48px.
- The layout changes at 576px, 600px, 750px, 768px, 992px and 1100px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 15.547px 44px rgba(0, 0, 0, 0.09)`
- `0 4px 16px rgba(0, 0, 0, 0.06)`
- `0 20px 60px rgba(35, 30, 21, 0.12)`

## Shapes

- Buttons: fully rounded.
- Cards: 16px radius.
- Text fields: 10px radius.
- Radii on the page: 4px, 10px, 16px, 24px, 26px and full.

## Motion

Links and buttons change state in `200ms ease`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #ffe01b, text #231e15, fully rounded, 48px high, border 1px solid #231e15, 15px weight 600; the page shows it on a picture.
- **Second button:** background #231e15, text #ffffff, fully rounded, 44px high, border 1px solid #231e15, 13px weight 700.
- **Card:** background #ffffff, 16px radius, shadow `0 15.547px 44px rgba(0, 0, 0, 0.09)`, 16px padding.
- **Text field:** background #ffffff, 10px radius, 47px high, border 1px solid #bdbcb9; in focus 1px solid #101010.
- **Navigation bar:** 68px high, background #f5f5f5, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #ffe01b for the main action on a screen.
- Do use the accents (#e7b75f and #ac8949) in small areas only.
- Don't set headlines in bold: the main headline has weight 400.
- Do tighten large headlines (-0.019em); leave running text at normal spacing.
- Do make buttons fully rounded.
