---
version: alpha
name: "Airtable"
description: "Design system of airtable.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#faf5e8"
  inverse: "#912e1f"
  text: "#181d26"
  heading: "#333840"
  muted: "#41454d"
  border: "#e0e2e6"
  primary: "#181d26"
  on-primary: "#ffffff"
  accent-1: "#912e1f"
  accent-2: "#254fad"
  accent-3: "#fa91e0"
  accent-4: "#fcb42a"
typography:
  display:
    fontFamily: Archivo
    fontSize: 40px
    fontWeight: 400
    lineHeight: 1.2
  h2:
    fontFamily: Archivo
    fontSize: 24px
    fontWeight: 400
    lineHeight: 1.63
  h3:
    fontFamily: Archivo
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.5
  body:
    fontFamily: Archivo
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.63
    letterSpacing: 0.007em
  nav:
    fontFamily: Archivo
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.25
  button:
    fontFamily: Archivo
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: 0.01em
  phone:
    display:
      fontFamily: Archivo
      fontSize: 32px
      fontWeight: 400
      lineHeight: 1.2
    h2:
      fontFamily: Archivo
      fontSize: 18px
      fontWeight: 400
      lineHeight: 1.63
rounded:
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  full: 9999px
spacing:
  2xs: 4px
  xs: 6px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  2xl: 32px
  3xl: 40px
  gutter: 24px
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
  navigation:
    backgroundColor: "{colors.background}"
    height: 121px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    height: 56px
    padding: 16px 24px
  button-secondary:
    textColor: "{colors.text}"
    rounded: "{rounded.sm}"
    height: 55px
    padding: 16px 24px
  card:
    backgroundColor: "#f8fafc"
    rounded: "{rounded.md}"
    padding: 24px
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
---

# Airtable

## Overview

Airtable has a light interface: cool near-black (#181d26) text on white (#ffffff). Actions are cool near-black (#181d26), so color comes from pictures and small accents. Everything is set in Archivo.

Measured with StyleGrab on https://www.airtable.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 76 % of the page. The site calls it `--color-primitive-neutrals-white`.
- **Surface (#faf5e8):** warm off-white, panels and cards that sit on the page, about 11 % of the page.
- **Inverse (#912e1f):** red, sections that switch to the opposite tone, about 7 % of the page.
- **Text (#181d26):** cool near-black, headlines and running text. The site calls it `--theme_upsell-text`.
- **Heading (#333840):** cool near-black, headlines. The site calls it `--theme_text`.
- **Muted (#41454d):** cool dark gray, secondary text, captions and labels. The site calls it `--theme_upsell-text-weak`.
- **Border (#e0e2e6):** cool very light gray, hairlines between areas. The site calls it `--theme_background-strong`.
- **Primary (#181d26):** cool near-black, the main button and other actions; text on it is #ffffff. The site calls it `--color-icon-primary`.
- **Accent 1 (#912e1f):** red, an accent for highlights and illustrations.
- **Accent 2 (#254fad):** blue, an accent for highlights and illustrations. The site calls it `--theme_button-background-primary-focus`.
- **Accent 3 (#fa91e0):** magenta, an accent for highlights and illustrations.
- **Accent 4 (#fcb42a):** amber, an accent for highlights and illustrations.

## Typography

- **Archivo** for headings, body text and navigation, weights 400, 500 and 600. It is free on Google Fonts.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Archivo | 40px | 400 | 1.2 | 0 | 32px |
| Section headline | Archivo | 24px | 400 | 1.63 | 0 | 18px |
| Card headline | Archivo | 20px | 500 | 1.5 | 0 | same |
| Running text | Archivo | 14px | 400 | 1.63 | 0.007em | same |
| Navigation | Archivo | 14px | 400 | 1.25 | 0 | same |
| Buttons | Archivo | 16px | 500 | 1.35 | 0.01em | same |

## Layout

- Side margin 24px.
- Sections have 64px of space above and below.
- Distances follow a 8px grid.
- Most used distances: 2px, 4px, 6px, 8px, 12px, 16px, 24px, 32px, 40px, 48px and 64px.
- The layout changes at 640px, 768px, 832px, 1024px, 1152px and 1664px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 0 1px rgba(0, 0, 0, 0.32), 0 0 2px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(45, 127, 249, 0.28), inset 0 0 0 0.5px rgba(0, 0, 0, 0.06)`
- `0 0 20px rgba(15, 48, 106, 0.05)`
- `0 0 1px rgba(0, 0, 0, 0.32), 0 0 2px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.08), inset 0 0 0 1px rgba(1, 20, 53, 0.12)`

## Shapes

- Buttons: 12px radius.
- Cards: 16px radius.
- Radii on the page: 12px, 16px, 24px, 32px and full.

## Motion

Links and buttons change state in `300ms ease`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #181d26, text #ffffff, 12px radius, 56px high, border 1px solid #181d26, 16px weight 500.
- **Second button:** no background, text #181d26, 12px radius, 55px high, border 1px solid #181d26, 16px weight 500.
- **Card:** background #f8fafc, 16px radius, border 1px solid #e0e2e6, 24px padding.
- **Navigation bar:** 121px high, background #ffffff, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #181d26 for the main action on a screen.
- Do use the accents (#912e1f, #254fad, #fa91e0 and #fcb42a) in small areas only.
- Don't set headlines in bold: the main headline has weight 400.
- Do round buttons by 12px, not more.
