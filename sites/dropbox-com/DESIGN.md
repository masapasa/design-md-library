---
version: alpha
name: "Dropbox"
description: "Design system of dropbox.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#f7f5f2"
  inverse: "#000000"
  text: "#1e1919"
  muted: "#716b61"
  border: "#f7f5f2"
  primary: "#0061fe"
  on-primary: "#f7f5f2"
  link: "#0044af"
  accent-1: "#dff29f"
  accent-2: "#cd2f7b"
typography:
  display:
    fontFamily: Sharp Grotesk
    fontSize: 66.2px
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: -0.015em
  h2:
    fontFamily: Sharp Grotesk
    fontSize: 26px
    fontWeight: 500
    lineHeight: 1.3
  h3:
    fontFamily: Sharp Grotesk
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.2
  body:
    fontFamily: Atlas Grotesk
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: Atlas Grotesk
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.57
  nav:
    fontFamily: Atlas Grotesk
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.43
  button:
    fontFamily: Atlas Grotesk
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.2
  phone:
    display:
      fontFamily: Sharp Grotesk
      fontSize: 40px
      fontWeight: 500
      lineHeight: 1.08
rounded:
  sm: 8px
  md: 12px
  lg: 16px
  full: 9999px
spacing:
  2xs: 4px
  xs: 6px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  2xl: 32px
  3xl: 48px
  gutter: 52px
motion:
  state-change:
    duration: 100ms
    timingFunction: cubic-bezier(0.4, 0, 0.6, 1)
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
    height: 72px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    height: 39px
    padding: 8px 24px
  button-primary-hover:
    backgroundColor: "#0057e5"
  button-secondary:
    textColor: "{colors.text}"
    rounded: "{rounded.lg}"
    height: 55px
    padding: 16px 24px
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.md}"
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

# Dropbox

## Overview

Dropbox has a light interface: warm near-black (#1e1919) text on white (#ffffff), with vivid blue (#0061fe) for actions. Headlines are set in Sharp Grotesk, running text in Atlas Grotesk.

Measured with StyleGrab on https://www.dropbox.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 69 % of the page. The site calls it `--dig-color__background__base`.
- **Surface (#f7f5f2):** warm off-white, panels and cards that sit on the page, about 12 % of the page. The site calls it `--dig-color__background__subtle`.
- **Inverse (#000000):** black, sections that switch to the opposite tone, about 8 % of the page. The site calls it `--DWG__TEMP__color__brand__graphite_600`.
- **Text (#1e1919):** warm near-black, headlines and running text. The site calls it `--dig-color__glyph__primary`.
- **Muted (#716b61):** warm dark gray, secondary text, captions and labels.
- **Border (#f7f5f2):** warm off-white, hairlines between areas. The site calls it `--dig-color__secondary__on-base`.
- **Primary (#0061fe):** vivid blue, the main button and other actions; text on it is #f7f5f2. The site calls it `--dig-color__glyph__accent`.
- **Link (#0044af):** vivid blue, links in running text.
- **Accent 1 (#dff29f):** yellow, an accent for highlights and illustrations. The site calls it `--dig-color__highlight__green`.
- **Accent 2 (#cd2f7b):** vivid pink, an accent for highlights and illustrations. The site calls it `--dig-color__accent__magenta`.

Largest gradient on the page: `linear-gradient(rgb(41, 44, 49), rgb(0, 0, 0))`.

## Typography

- **Atlas Grotesk** for body text and navigation, weights 400, 500 and 700. It is sold by Commercial Type. Without a license use Inter, which is free on Google Fonts and looks similar.
- **Sharp Grotesk** for headings, weight 500. It is sold by Sharp Type. Without a license use Archivo, which is free on Google Fonts and looks similar.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Sharp Grotesk | 66.2px | 500 | 1.08 | -0.015em | 40px |
| Section headline | Sharp Grotesk | 26px | 500 | 1.3 | 0 | same |
| Card headline | Sharp Grotesk | 18px | 500 | 1.2 | 0 | same |
| Running text | Atlas Grotesk | 16px | 400 | 1.5 | 0 | same |
| Small text | Atlas Grotesk | 14px | 400 | 1.57 | 0 | same |
| Navigation | Atlas Grotesk | 14px | 400 | 1.43 | 0 | same |
| Buttons | Atlas Grotesk | 16px | 500 | 1.2 | 0 | same |

## Layout

- Side margin 52px on large screens, 24px on phones.
- Sections have 120px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 4px, 6px, 8px, 12px, 16px, 24px, 32px, 48px, 52px, 72px and 120px.
- The layout changes at 480px, 768px, 1024px, 1280px, 1440px and 1920px.

## Elevation & Depth

The design is flat: no drop shadows. Areas are separated by hairlines in #f7f5f2.

## Shapes

- Buttons: 8px radius.
- Cards: 12px radius.
- Radii on the page: 8px, 12px, 16px and full.

## Motion

Links and buttons change state in `100ms cubic-bezier(0.4, 0, 0.6, 1)`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #0061fe, text #f7f5f2, 8px radius, 39px high, border 2px solid #0061fe, 16px weight 500; on hover background #0057e5.
- **Second button:** no background, text #1e1919, 16px radius, 55px high, border 2px solid #1e1919, 16px weight 500.
- **Card:** background #f7f5f2, 12px radius.
- **Navigation bar:** 72px high, background #ffffff, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #0061fe for the main action on a screen.
- Do use the accents (#dff29f and #cd2f7b) in small areas only.
- Do keep headlines at weight 500, not bolder.
- Do tighten large headlines (-0.015em); leave running text at normal spacing.
- Don't add drop shadows.
- Do round buttons by 8px, not more.
