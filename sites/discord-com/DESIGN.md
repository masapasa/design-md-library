---
version: alpha
name: "Discord"
description: "Design system of discord.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#1a2081"
  surface: "#1a1a1a"
  inverse: "#ffffff"
  text: "#ffffff"
  primary: "#ffffff"
  on-primary: "#23272a"
  accent-1: "#5865f2"
typography:
  display:
    fontFamily: Abcgintodiscordnord
    fontSize: 56px
    fontWeight: 700
    lineHeight: 0.86
    letterSpacing: -0.01em
  h2:
    fontFamily: Abcgintodiscordnord
    fontSize: 36px
    fontWeight: 800
    lineHeight: 0.93
    letterSpacing: -0.01em
  body:
    fontFamily: Abcgintodiscord
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.3
  small:
    fontFamily: Abcgintodiscord
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  nav:
    fontFamily: Abcgintodiscord
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.2
  button:
    fontFamily: Abcgintodiscord
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: 0.013em
  phone:
    display:
      fontFamily: Abcgintodiscordnord
      fontSize: 27px
      fontWeight: 700
      lineHeight: 0.86
    h2:
      fontFamily: Abcgintodiscordnord
      fontSize: 27px
      fontWeight: 800
      lineHeight: 0.93
    body:
      fontFamily: Abcgintodiscord
      fontSize: 16px
      fontWeight: 400
      lineHeight: 1.3
rounded:
  sm: 12px
  md: 16px
  lg: 50px
  xl: 120px
spacing:
  2xs: 4px
  xs: 8px
  sm: 10px
  md: 16px
  lg: 24px
  xl: 35px
  2xl: 48px
  3xl: 95px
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
  navigation:
    backgroundColor: "{colors.background}"
    height: 80px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    height: 65px
    padding: 15px 24px
  button-primary-hover:
    backgroundColor: "#c8c9cf"
  button-secondary:
    backgroundColor: "{colors.accent-1}"
    textColor: "{colors.text}"
    rounded: "{rounded.sm}"
    height: 65px
    padding: 20px 24px
  panel:
    backgroundColor: "{colors.surface}"
  inverse-section:
    backgroundColor: "{colors.inverse}"
  highlight-1:
    backgroundColor: "{colors.accent-1}"
---

# Discord

## Overview

Discord has a dark interface: white (#ffffff) text on deep indigo (#1a2081). Actions are white (#ffffff), so color comes from pictures and small accents. Headlines are set in Abcgintodiscordnord, running text in Abcgintodiscord.

Measured with StyleGrab on https://discord.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#1a2081):** deep indigo, the page itself, about 44 % of the page.
- **Surface (#1a1a1a):** near-black, panels and cards that sit on the page, about 20 % of the page.
- **Inverse (#ffffff):** white, sections that switch to the opposite tone, about 15 % of the page. The site calls it `--neutral-1`.
- **Text (#ffffff):** white, headlines and running text. The site calls it `--neutral-1`.
- **Primary (#ffffff):** white, the main button and other actions; text on it is #23272a. The site calls it `--neutral-1`.
- **Accent 1 (#5865f2):** vivid indigo, an accent for highlights and illustrations. The site calls it `--brand`.

## Typography

- **Abcgintodiscord** for body text and navigation, weights 400 and 500. Check its license before you use it.
- **Abcgintodiscordnord** for headings, weights 700 and 800. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Abcgintodiscordnord | 56px | 700 | 0.86 | -0.01em | 27px |
| Section headline | Abcgintodiscordnord | 36px | 800 | 0.93 | -0.01em | 27px |
| Running text | Abcgintodiscord | 20px | 400 | 1.3 | 0 | 16px |
| Small text | Abcgintodiscord | 16px | 400 | 1.5 | 0 | same |
| Navigation | Abcgintodiscord | 16px | 500 | 1.2 | 0 | same |
| Buttons | Abcgintodiscord | 20px | 400 | 1.3 | 0.013em | same |

## Layout

- Side margin 40px on large screens, 24px on phones.
- Sections have 95px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 4px, 8px, 10px, 12px, 16px, 24px, 28px, 35px, 40px, 42px and 48px.
- The layout changes at 768px, 1280px, 1440px and 1920px.

## Elevation & Depth

The design is flat: no drop shadows. Areas are separated by a change of background to #1a1a1a.

## Shapes

- Buttons: 12px radius.
- Radii on the page: 12px, 16px, 50px and 120px.

## Motion

Links and buttons change state in `300ms ease`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #ffffff, text #23272a, 12px radius, 65px high, 20px weight 400; the page shows it on a picture; on hover background #c8c9cf and a different shadow.
- **Second button:** background #5865f2, text #ffffff, 12px radius, 65px high, 20px weight 400; the page shows it on a picture.
- **Navigation bar:** 80px high, background #1a2081.

## Do's and Don'ts

- Do keep #ffffff for the main action on a screen.
- Do use the accents (#5865f2) in small areas only.
- Do keep headlines heavy (weight 700).
- Don't add drop shadows.
- Do round buttons by 12px, not more.
