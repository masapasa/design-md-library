---
version: alpha
name: "Khan Academy"
description: "Design system of khanacademy.org, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#ebf1fd"
  inverse: "#000000"
  text: "#151521"
  muted: "#4a4c53"
  border: "#cbcbcd"
  primary: "#5753fa"
  on-primary: "#ffffff"
  accent-1: "#252368"
  accent-2: "#a9dafd"
  accent-3: "#fcc539"
  accent-4: "#72bb82"
  accent-5: "#f97b4f"
typography:
  display:
    fontFamily: Plus Jakarta Sans
    fontSize: 42px
    fontWeight: 700
    lineHeight: 1.1
  h2:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: 700
    lineHeight: 1.33
  h4:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: 700
    lineHeight: 1.29
  body:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.71
  small:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: 700
    lineHeight: 1.33
  nav:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.4
  button:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.5
  phone:
    display:
      fontFamily: Plus Jakarta Sans
      fontSize: 24px
      fontWeight: 700
      lineHeight: 1.1
rounded:
  none: 0px
  sm: 8px
  md: 12px
  lg: 16px
  full: 9999px
spacing:
  2xs: 8px
  xs: 10px
  sm: 16px
  md: 20px
  lg: 32px
  xl: 48px
  2xl: 64px
  3xl: 88px
  gutter: 64px
motion:
  state-change:
    duration: 100ms
    timingFunction: ease-in-out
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
    height: 60px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    height: 40px
    padding: 0 16px
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    rounded: "{rounded.sm}"
    height: 40px
    padding: 0 16px
  card:
    backgroundColor: "{colors.background}"
    rounded: "{rounded.none}"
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
  highlight-5:
    backgroundColor: "{colors.accent-5}"
---

# Khan Academy

## Overview

Khan Academy has a light interface: cool near-black (#151521) text on white (#ffffff), with vivid indigo (#5753fa) for actions. Everything is set in Plus Jakarta Sans.

Measured with StyleGrab on https://www.khanacademy.org/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 54 % of the page. The site calls it `--tc-bg-color`.
- **Surface (#ebf1fd):** cool very light gray, panels and cards that sit on the page, about 10 % of the page. The site calls it `--wb-graphicsPalette-blue_80`.
- **Inverse (#000000):** black, sections that switch to the opposite tone, about 14 % of the page. The site calls it `--wb-semanticColor-graphics-externalBrands-apple-brand`.
- **Text (#151521):** cool near-black, headlines and running text. The site calls it `--wb-semanticColor-dataVisualization-heatmap-mastery-foreground-band_000`.
- **Muted (#4a4c53):** cool dark gray, secondary text, captions and labels. The site calls it `--wb-graphicsPalette-gray_10`.
- **Border (#cbcbcd):** light gray, hairlines between areas. The site calls it `--wb-graphicsPalette-gray_60`.
- **Primary (#5753fa):** vivid indigo, the main button and other actions; text on it is #ffffff. The site calls it `--lightBlue`.
- **Accent 1 (#252368):** deep indigo, an accent for highlights and illustrations. The site calls it `--wb-graphicsPalette-blue_05`.
- **Accent 2 (#a9dafd):** muted blue, an accent for highlights and illustrations. The site calls it `--wb-semanticColor-learning-background-due-default`.
- **Accent 3 (#fcc539):** yellow, an accent for highlights and illustrations. The site calls it `--wb-semanticColor-dataVisualization-heatmap-mastery-background-band_040`.
- **Accent 4 (#72bb82):** green, an accent for highlights and illustrations. The site calls it `--wb-semanticColor-graphics-characters-flesh-green-background-subtle`.
- **Accent 5 (#f97b4f):** red-orange, an accent for highlights and illustrations. The site calls it `--wb-semanticColor-graphics-characters-flesh-orange-background-subtle`.

## Typography

- **Plus Jakarta Sans** for headings, body text and navigation, weights 400, 500, 600 and 700. It is free on Google Fonts.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Plus Jakarta Sans | 42px | 700 | 1.1 | 0 | 24px |
| Section headline | Plus Jakarta Sans | 18px | 700 | 1.33 | 0 | same |
| Small headline | Plus Jakarta Sans | 14px | 700 | 1.29 | 0 | same |
| Running text | Plus Jakarta Sans | 14px | 400 | 1.71 | 0 | same |
| Small text | Plus Jakarta Sans | 12px | 700 | 1.33 | 0 | same |
| Navigation | Plus Jakarta Sans | 16px | 700 | 1.4 | 0 | same |
| Buttons | Plus Jakarta Sans | 16px | 700 | 1.5 | 0 | same |

## Layout

- Side margin 64px on large screens, 16px on phones.
- Sections have 88px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 8px, 10px, 12px, 16px, 20px, 24px, 32px, 36px, 48px, 64px and 88px.
- The layout changes at 426px, 543px, 768px, 1024px and 1200px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 2px 2px rgba(37, 35, 104, 0.2)`
- `0 8px 16px rgba(0, 0, 0, 0.1)`

## Shapes

- Buttons: 8px radius.
- Cards: square.
- Radii on the page: 8px, 12px, 16px and full.

## Motion

Links and buttons change state in `100ms ease-in-out`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #5753fa, text #ffffff, 8px radius, 40px high, 16px weight 700.
- **Second button:** background #ebf1fd, text #5753fa, 8px radius, 40px high, border 1px solid #bfcaff, 16px weight 700.
- **Card:** background #ffffff, square, border 1px solid #cbcbcd.
- **Navigation bar:** 60px high, background #ffffff.

## Do's and Don'ts

- Do keep #5753fa for the main action on a screen.
- Do use the accents (#252368, #a9dafd, #fcc539, #72bb82 and #f97b4f) in small areas only.
- Do keep headlines heavy (weight 700).
- Do round buttons by 8px, not more.
