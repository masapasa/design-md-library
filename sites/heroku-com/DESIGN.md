---
version: alpha
name: "Heroku"
description: "Design system of heroku.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#f9f9fb"
  text: "#181818"
  muted: "#333d47"
  border: "#dddddd"
  primary: "#0176d3"
  on-primary: "#ffffff"
  accent-1: "#300b60"
  accent-2: "#5a1ba9"
typography:
  display:
    fontFamily: ITC Avant Garde
    fontSize: 40px
    fontWeight: 600
    lineHeight: 1.2
  h2:
    fontFamily: ITC Avant Garde
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.25
  h3:
    fontFamily: ITC Avant Garde
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.33
  h4:
    fontFamily: ITC Avant Garde
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: 0.005em
  body:
    fontFamily: Salesforce Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
  small:
    fontFamily: Benton Sans
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.33
  nav:
    fontFamily: Salesforce Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: 0.018em
  button:
    fontFamily: Salesforce Sans
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: -0.002em
  code:
    fontFamily: Menlo
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
  phone:
    display:
      fontFamily: ITC Avant Garde
      fontSize: 30px
      fontWeight: 600
      lineHeight: 1.2
    h2:
      fontFamily: ITC Avant Garde
      fontSize: 24px
      fontWeight: 600
      lineHeight: 1.25
rounded:
  md: 4px
  full: 9999px
spacing:
  xs: 10px
  sm: 15px
  md: 20px
  lg: 30px
  xl: 50px
  2xl: 75px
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
    height: 167px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    height: 52px
    padding: 12px 32px
  button-primary-hover:
    backgroundColor: "#0b5cab"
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

# Heroku

## Overview

Heroku has a light interface: near-black (#181818) text on white (#ffffff), with blue (#0176d3) for actions. Headlines are set in ITC Avant Garde, running text in Salesforce Sans.

Measured with StyleGrab on https://www.heroku.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 73 % of the page. The site calls it `--e-global-color-d947ae6`.
- **Surface (#f9f9fb):** off-white, panels and cards that sit on the page, about 19 % of the page. The site calls it `--e-global-color-41f33e2`.
- **Text (#181818):** near-black, headlines and running text.
- **Muted (#333d47):** cool near-black, secondary text, captions and labels. The site calls it `--e-global-color-text`.
- **Border (#dddddd):** light gray, hairlines between areas.
- **Primary (#0176d3):** blue, the main button and other actions; text on it is #ffffff.
- **Accent 1 (#300b60):** deep violet, an accent for highlights and illustrations. The site calls it `--e-global-color-6afeba7`.
- **Accent 2 (#5a1ba9):** vivid violet, an accent for highlights and illustrations. The site calls it `--e-global-color-697d8ed`.

Largest gradient on the page: `linear-gradient(rgb(48, 11, 96) 5%, rgb(90, 27, 169) 95%)`.

## Typography

- **Salesforce Sans** for body text and navigation, weights 400 and 700. Check its license before you use it.
- **ITC Avant Garde** for headings, weights 600 and 700. It is sold by Monotype. Without a license use Poppins, which is free on Google Fonts and looks similar.
- **Benton Sans** for small parts of the page, weights 400, 600 and 700. It is sold by Font Bureau. Without a license use Libre Franklin, which is free on Google Fonts and looks similar.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | ITC Avant Garde | 40px | 600 | 1.2 | 0 | 30px |
| Section headline | ITC Avant Garde | 32px | 600 | 1.25 | 0 | 24px |
| Card headline | ITC Avant Garde | 24px | 600 | 1.33 | 0 | same |
| Small headline | ITC Avant Garde | 16px | 600 | 1.5 | 0.005em | same |
| Running text | Salesforce Sans | 16px | 400 | 1.6 | 0 | same |
| Small text | Benton Sans | 15px | 400 | 1.33 | 0 | same |
| Navigation | Salesforce Sans | 14px | 400 | 1 | 0.018em | same |
| Buttons | Salesforce Sans | 16px | 700 | 1.5 | -0.002em | same |
| Code | Menlo | 16px | 400 | 1.6 | 0 | same |

## Layout

- Distances follow a 5px grid.
- Most used distances: 2px, 10px, 12px, 15px, 20px, 24px, 30px, 32px, 50px, 60px and 75px.
- The layout changes at 426px, 550px, 768px, 1024px, 1025px and 1400px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 10px 15px rgba(0, 0, 0, 0.1), 0 4px 6px rgba(0, 0, 0, 0.05)`

## Shapes

- Buttons: 4px radius.
- Radii on the page: 4px and full.

## Components

- **Main button:** background #0176d3, text #ffffff, 4px radius, 52px high, border 2px solid #0176d3, 16px weight 700; on hover background #0b5cab and border 2px solid #0b5cab.
- **Navigation bar:** 167px high, background #ffffff.

## Do's and Don'ts

- Do keep #0176d3 for the main action on a screen.
- Do use the accents (#300b60 and #5a1ba9) in small areas only.
- Do keep headlines at weight 600, not bolder.
- Do round buttons by 4px, not more.
