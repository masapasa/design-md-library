---
version: alpha
name: "Typeform"
description: "Design system of typeform.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#faf9fb"
  surface: "#ffffff"
  inverse: "#2a222b"
  text: "#2a222b"
  primary: "#2a222b"
  on-primary: "#faf9fb"
  accent-1: "#a25fba"
  dark:
    background: "#2a222b"
    surface: "#3e3040"
    inverse: "#faf9fb"
    text: "#faf9fb"
    muted: "#eccffa"
    border: "#564b58"
    primary: "#faf9fb"
    on-primary: "#2a222b"
typography:
  display:
    fontFamily: Tobias
    fontSize: 80px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: -0.012em
  h2:
    fontFamily: TWK Lausanne
    fontSize: 24px
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: -0.01em
  h4:
    fontFamily: TWK Lausanne
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1
  body:
    fontFamily: TWK Lausanne
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.3
  small:
    fontFamily: TWK Lausanne
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.49
  nav:
    fontFamily: TWK Lausanne
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.4
  button:
    fontFamily: TWK Lausanne
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1
  phone:
    display:
      fontFamily: Tobias
      fontSize: 48px
      fontWeight: 400
      lineHeight: 1
rounded:
  sm: 8px
  md: 12px
  lg: 24px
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
  gutter: 48px
motion:
  state-change:
    duration: 300ms
    timingFunction: ease-out
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
  navigation:
    backgroundColor: "{colors.inverse}"
    height: 88px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    height: 48px
    padding: 8px 24px
  button-primary-hover:
    backgroundColor: "#564b58"
  button-secondary:
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    height: 48px
    padding: 8px 24px
  card:
    backgroundColor: "#eeecee"
    rounded: "{rounded.lg}"
    padding: 32px
  panel:
    backgroundColor: "{colors.surface}"
  inverse-section:
    backgroundColor: "{colors.inverse}"
  highlight-1:
    backgroundColor: "{colors.accent-1}"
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
  inverse-section-dark:
    backgroundColor: "{colors.dark.inverse}"
---

# Typeform

## Overview

Typeform has a light interface: cool near-black (#2a222b) text on off-white (#faf9fb). Actions are cool near-black (#2a222b), so color comes from pictures and small accents. Headlines are set in Tobias, running text in TWK Lausanne. There is a dark theme too in the style sheet, shown with a "dark" class.

Measured with StyleGrab on https://www.typeform.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#faf9fb):** off-white, the page itself, about 29 % of the page. The site calls it `--tokens--surfaces--background-idle`.
- **Surface (#ffffff):** white, panels and cards that sit on the page, about 7 % of the page.
- **Inverse (#2a222b):** cool near-black, sections that switch to the opposite tone, about 58 % of the page. The site calls it `--tag--bg-colour-1`.
- **Text (#2a222b):** cool near-black, headlines and running text. The site calls it `--tokens--tag--tag-text-idle`.
- **Primary (#2a222b):** cool near-black, the main button and other actions; text on it is #faf9fb. The site calls it `--tokens--button--tertiary-idle`.
- **Accent 1 (#a25fba):** magenta, an accent for highlights and illustrations. The site calls it `--_colour-primitives---primitives--purple--600`.

### Dark theme

- **Background (#2a222b):** cool near-black.
- **Surface (#3e3040):** cool near-black.
- **Inverse (#faf9fb):** off-white.
- **Text (#faf9fb):** off-white.
- **Muted (#eccffa):** pale magenta.
- **Border (#564b58):** cool dark gray.
- **Primary (#faf9fb):** off-white.

Largest gradient on the page: `linear-gradient(rgba(42, 34, 44, 0) 36%, rgb(42, 34, 44))`.

## Typography

- **TWK Lausanne** for body text and navigation, weights 400 and 700. It is sold by Weltkern. Without a license use Inter, which is free on Google Fonts and looks similar.
- **Tobias** for headings, weight 400. It is sold by Displaay. Without a license use Newsreader, which is free on Google Fonts and looks similar.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Tobias | 80px | 400 | 1 | -0.012em | 48px |
| Section headline | TWK Lausanne | 24px | 400 | 1.15 | -0.01em | same |
| Small headline | TWK Lausanne | 16px | 700 | 1 | 0 | same |
| Running text | TWK Lausanne | 16px | 400 | 1.3 | 0 | same |
| Small text | TWK Lausanne | 14px | 400 | 1.49 | 0 | same |
| Navigation | TWK Lausanne | 16px | 400 | 1.4 | 0 | same |
| Buttons | TWK Lausanne | 16px | 400 | 1 | 0 | same |

## Layout

- Side margin 48px on large screens, 16px on phones.
- Sections have 80px of space above and below.
- Distances follow a 8px grid.
- Most used distances: 4px, 6px, 8px, 12px, 16px, 20px, 24px, 32px, 40px, 48px and 54px.
- The layout changes at 426px, 550px, 768px, 769px, 992px and 1024px.

## Elevation & Depth

Shadows in use, strongest first:

- `inset -10px -10px 20px -10px rgba(173, 158, 177, 0.07), inset 10px 10px 20px -9px #251c27`
- `0 0 25px rgba(162, 95, 186, 0.3)`
- `0 0 15px #ddb7f0`

## Shapes

- Buttons: 12px radius.
- Cards: 24px radius.
- Radii on the page: 8px, 12px, 24px and full.

## Motion

Links and buttons change state in `300ms ease-out`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #2a222b, text #faf9fb, 12px radius, 48px high, 16px weight 400; on hover background #564b58.
- **Second button:** no background, text #2a222b, 12px radius, 48px high, border 1px solid #2a222b, 16px weight 400.
- **Card:** background #eeecee, 24px radius, 32px padding.
- **Navigation bar:** 88px high, background #2a222b, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #2a222b for the main action on a screen.
- Do use the accents (#a25fba) in small areas only.
- Don't set headlines in bold: the main headline has weight 400.
- Do round buttons by 12px, not more.
