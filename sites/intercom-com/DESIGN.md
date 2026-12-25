---
version: alpha
name: "Intercom"
description: "Design system of intercom.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#faf9f6"
  surface: "#ffffff"
  text: "#111111"
  muted: "#414141"
  border: "#e1e0dd"
  primary: "#111111"
  on-primary: "#ffffff"
  accent-1: "#0007cb"
  accent-2: "#165fc6"
typography:
  display:
    fontFamily: Saans
    fontSize: 64px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: -0.037em
  h2:
    fontFamily: Saans
    fontSize: 48px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: -0.033em
  h3:
    fontFamily: Saans
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: -0.01em
  body:
    fontFamily: Serrif
    fontSize: 16px
    fontWeight: 300
    lineHeight: 1.4
    letterSpacing: -0.01em
  small:
    fontFamily: Saans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.4
  nav:
    fontFamily: Saans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.29
    letterSpacing: 0.035em
  button:
    fontFamily: Saans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  phone:
    display:
      fontFamily: Saans
      fontSize: 40px
      fontWeight: 400
      lineHeight: 1
    h2:
      fontFamily: Saans
      fontSize: 30px
      fontWeight: 400
      lineHeight: 1
    body:
      fontFamily: Serrif
      fontSize: 14px
      fontWeight: 300
      lineHeight: 1.4
rounded:
  sm: 4px
  md: 8px
  lg: 12px
  xl: 16px
  full: 9999px
spacing:
  2xs: 4px
  xs: 6px
  sm: 8px
  md: 10px
  lg: 14px
  xl: 24px
  2xl: 32px
  3xl: 40px
  gutter: 16px
motion:
  state-change:
    duration: 200ms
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
    height: 108px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    height: 40px
    padding: 4px 14px
  button-secondary:
    textColor: "{colors.text}"
    rounded: "{rounded.sm}"
    height: 40px
    padding: 4px 14px
  panel:
    backgroundColor: "{colors.surface}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
  highlight-1:
    backgroundColor: "{colors.accent-1}"
  highlight-2:
    backgroundColor: "{colors.accent-2}"
---

# Intercom

## Overview

Intercom has a light interface: near-black (#111111) text on warm off-white (#faf9f6). Actions are near-black (#111111), so color comes from pictures and small accents. Headlines are set in Saans, running text in Serrif.

Measured with StyleGrab on https://www.intercom.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#faf9f6):** warm off-white, the page itself, about 28 % of the page. The site calls it `--color-off-white`.
- **Surface (#ffffff):** white, panels and cards that sit on the page, about 57 % of the page. The site calls it `--color-white`.
- **Text (#111111):** near-black, headlines and running text. The site calls it `--button-secondary-foreground`.
- **Muted (#414141):** dark gray, secondary text, captions and labels.
- **Border (#e1e0dd):** warm very light gray, hairlines between areas.
- **Primary (#111111):** near-black, the main button and other actions; text on it is #ffffff. The site calls it `--button-secondary-border`.
- **Accent 1 (#0007cb):** deep blue, an accent for highlights and illustrations. The site calls it `--color-helpdesk`.
- **Accent 2 (#165fc6):** vivid blue, an accent for highlights and illustrations.

Largest gradient on the page: `linear-gradient(in oklab, rgb(200, 203, 208) 0%, rgba(0, 0, 0, 0) 100%)`.

## Typography

- **Saans** for headings and navigation, weight 400. It is sold by Displaay. Without a license use Inter, which is free on Google Fonts and looks similar.
- **Serrif** for body text, weight 300. Check its license before you use it.
- **System UI** for small parts of the page, weights 400, 500 and 600. The visitor's own system font.
- **Saans Mono** for small parts of the page, weight 400. It is sold by Displaay. Without a license use DM Mono, which is free on Google Fonts and looks similar.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Saans | 64px | 400 | 1 | -0.037em | 40px |
| Section headline | Saans | 48px | 400 | 1 | -0.033em | 30px |
| Card headline | Saans | 20px | 400 | 1.2 | -0.01em | same |
| Running text | Serrif | 16px | 300 | 1.4 | -0.01em | 14px |
| Small text | Saans | 14px | 400 | 1.4 | 0 | same |
| Navigation | Saans | 14px | 400 | 1.29 | 0.035em | same |
| Buttons | Saans | 16px | 400 | 1.5 | 0 | same |

## Layout

- Side margin 16px.
- Sections have 80px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 4px, 6px, 8px, 10px, 12px, 14px, 16px, 24px, 32px, 40px and 80px.
- The layout changes at 640px, 768px, 1024px, 1280px, 1400px and 1536px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 1px 3px rgba(0, 0, 0, 0.04), 0 12px 32px rgba(0, 0, 0, 0.06)`
- `0 1px 3px rgba(0, 0, 0, 0.04), 0 12px 32px rgba(0, 0, 0, 0.08)`
- `0 1px 2px rgba(0, 0, 0, 0.04)`

## Shapes

- Buttons: 4px radius.
- Radii on the page: 4px, 8px, 12px, 16px and full.

## Motion

Links and buttons change state in `200ms ease-out`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #111111, text #ffffff, 4px radius, 40px high, 16px weight 400.
- **Second button:** no background, text #111111, 4px radius, 40px high, border 1px solid #111111, 16px weight 400.
- **Navigation bar:** 108px high, background #faf9f6, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #111111 for the main action on a screen.
- Do use the accents (#0007cb and #165fc6) in small areas only.
- Don't set headlines in bold: the main headline has weight 400.
- Do tighten large headlines (-0.037em); leave running text at normal spacing.
- Do round buttons by 4px, not more.
