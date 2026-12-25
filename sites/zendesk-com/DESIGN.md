---
version: alpha
name: "Zendesk"
description: "Design system of zendesk.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#f3f3f3"
  inverse: "#203524"
  text: "#11110d"
  border: "#e5e5e4"
  primary: "#d1f470"
  on-primary: "#11110d"
  accent-1: "#70a32a"
typography:
  display:
    fontFamily: Vanilla Sans
    fontSize: 68px
    fontWeight: 500
    lineHeight: 1.05
  h2:
    fontFamily: Vanilla Sans
    fontSize: 42px
    fontWeight: 500
    lineHeight: 1.15
  h3:
    fontFamily: Vanilla Sans
    fontSize: 26px
    fontWeight: 500
    lineHeight: 1.25
  h4:
    fontFamily: Vanilla Sans
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.45
  body:
    fontFamily: Vanilla Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.45
  small:
    fontFamily: Vanilla Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.4
  nav:
    fontFamily: Vanilla Sans
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.44
  button:
    fontFamily: Vanilla Sans
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.56
  phone:
    display:
      fontFamily: Vanilla Sans
      fontSize: 43px
      fontWeight: 500
      lineHeight: 1.05
    h2:
      fontFamily: Vanilla Sans
      fontSize: 30px
      fontWeight: 500
      lineHeight: 1.15
    h3:
      fontFamily: Vanilla Sans
      fontSize: 22px
      fontWeight: 500
      lineHeight: 1.25
    h4:
      fontFamily: Vanilla Sans
      fontSize: 15px
      fontWeight: 700
      lineHeight: 1.45
    body:
      fontFamily: Vanilla Sans
      fontSize: 15px
      fontWeight: 400
      lineHeight: 1.45
rounded:
  sm: 12px
  md: 16px
  lg: 40px
spacing:
  2xs: 4px
  xs: 8px
  sm: 10px
  md: 16px
  lg: 20px
  xl: 30px
  2xl: 40px
  3xl: 88px
motion:
  state-change:
    duration: 600ms
    timingFunction: cubic-bezier(0.7, 0, 0.3, 1)
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
  navigation:
    backgroundColor: "{colors.background}"
    height: 80px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    height: 48px
    padding: 10px 20px
  card:
    backgroundColor: "#f5f5f2"
    rounded: "{rounded.lg}"
    padding: 32px
  input:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    rounded: "{rounded.sm}"
    height: 48px
    padding: 0 12px
  panel:
    backgroundColor: "{colors.surface}"
  inverse-section:
    backgroundColor: "{colors.inverse}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
  highlight-1:
    backgroundColor: "{colors.accent-1}"
---

# Zendesk

## Overview

Zendesk has a light interface: cool near-black (#11110d) text on white (#ffffff), with lime green (#d1f470) for actions. Everything is set in Vanilla Sans.

Measured with StyleGrab on https://www.zendesk.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 63 % of the page.
- **Surface (#f3f3f3):** very light gray, panels and cards that sit on the page, about 17 % of the page.
- **Inverse (#203524):** deep green, sections that switch to the opposite tone, about 15 % of the page.
- **Text (#11110d):** cool near-black, headlines and running text.
- **Border (#e5e5e4):** very light gray, hairlines between areas.
- **Primary (#d1f470):** lime green, the main button and other actions; text on it is #11110d.
- **Accent 1 (#70a32a):** lime green, an accent for highlights and illustrations.

Largest gradient on the page: `radial-gradient(at 50% 85%, rgb(53, 94, 52) 25%, rgb(17, 17, 13) 100%)`.

## Typography

- **Vanilla Sans** for headings, body text and navigation, weights 400, 500, 600 and 700. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Vanilla Sans | 68px | 500 | 1.05 | 0 | 43px |
| Section headline | Vanilla Sans | 42px | 500 | 1.15 | 0 | 30px |
| Card headline | Vanilla Sans | 26px | 500 | 1.25 | 0 | 22px |
| Small headline | Vanilla Sans | 16px | 700 | 1.45 | 0 | 15px |
| Running text | Vanilla Sans | 16px | 400 | 1.45 | 0 | 15px |
| Small text | Vanilla Sans | 14px | 400 | 1.4 | 0 | same |
| Navigation | Vanilla Sans | 16px | 600 | 1.44 | 0 | same |
| Buttons | Vanilla Sans | 18px | 600 | 1.56 | 0 | same |

## Layout

- Sections have 88px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 4px, 8px, 10px, 12px, 16px, 20px, 24px, 30px, 32px, 40px and 88px.
- The layout changes at 481px, 550px, 768px, 970px, 1150px and 1600px.

## Elevation & Depth

The design is flat: no drop shadows. Areas are separated by hairlines in #e5e5e4.

## Shapes

- Buttons: 16px radius.
- Cards: 40px radius.
- Text fields: 12px radius.
- Radii on the page: 12px, 16px and 40px.

## Motion

Links and buttons change state in `600ms cubic-bezier(0.7, 0, 0.3, 1)`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #d1f470, text #11110d, 16px radius, 48px high, 18px weight 600; the page shows it on #11110d.
- **Card:** background #f5f5f2, 40px radius, 32px padding.
- **Text field:** background #ffffff, 12px radius, 48px high, border 1px solid #d5d5d2.
- **Navigation bar:** 80px high, background #ffffff, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #d1f470 for the main action on a screen.
- Do use the accents (#70a32a) in small areas only.
- Do keep headlines at weight 500, not bolder.
- Don't add drop shadows.
- Do round buttons by 16px, not more.
