---
version: alpha
name: "HubSpot"
description: "Design system of hubspot.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#fcded2"
  inverse: "#1f1f1f"
  text: "#1f1f1f"
  border: "#e3e3e3"
  primary: "#ff4800"
  on-primary: "#ffffff"
typography:
  display:
    fontFamily: HubSpot Serif
    fontSize: 65px
    fontWeight: 300
    lineHeight: 1.2
  h2:
    fontFamily: HubSpot Serif
    fontSize: 40px
    fontWeight: 300
    lineHeight: 1.1
  h3:
    fontFamily: HubSpot Sans
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.56
  body:
    fontFamily: HubSpot Sans
    fontSize: 16px
    fontWeight: 300
    lineHeight: 1.75
  small:
    fontFamily: HubSpot Sans
    fontSize: 14px
    fontWeight: 300
    lineHeight: 1.57
  nav:
    fontFamily: HubSpot Sans
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.67
  button:
    fontFamily: HubSpot Sans
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.78
  phone:
    display:
      fontFamily: HubSpot Serif
      fontSize: 40px
      fontWeight: 300
      lineHeight: 1.2
    h2:
      fontFamily: HubSpot Serif
      fontSize: 32px
      fontWeight: 300
      lineHeight: 1.1
rounded:
  sm: 4px
  md: 8px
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
  3xl: 40px
  gutter: 16px
  container: 1220px
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
  navigation:
    backgroundColor: "{colors.background}"
    height: 128px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    height: 68px
    padding: 16px 40px
  button-primary-hover:
    backgroundColor: "#c93700"
  button-secondary:
    textColor: "{colors.primary}"
    rounded: "{rounded.md}"
    height: 68px
    padding: 16px 40px
  card:
    backgroundColor: "{colors.background}"
    rounded: "{rounded.lg}"
    padding: 32px
  panel:
    backgroundColor: "{colors.surface}"
  inverse-section:
    backgroundColor: "{colors.inverse}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
---

# HubSpot

## Overview

HubSpot has a light interface: near-black (#1f1f1f) text on white (#ffffff), with vivid red-orange (#ff4800) for actions. Headlines are set in HubSpot Serif, running text in HubSpot Sans.

Measured with StyleGrab on https://www.hubspot.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 72 % of the page. The site calls it `--hubspot-2025-white`.
- **Surface (#fcded2):** peach, panels and cards that sit on the page, about 10 % of the page.
- **Inverse (#1f1f1f):** near-black, sections that switch to the opposite tone, about 12 % of the page. The site calls it `--cl-color-background-footer-01`.
- **Text (#1f1f1f):** near-black, headlines and running text. The site calls it `--cl-text-color`.
- **Border (#e3e3e3):** very light gray, hairlines between areas.
- **Primary (#ff4800):** vivid red-orange, the main button and other actions; text on it is #ffffff. The site calls it `--cl-color-border-brand-01`.

Largest gradient on the page: `linear-gradient(257deg, rgba(251, 221, 208, 0.3) -32.4%, rgba(255, 165, 129, 0.3) -3.42%, rgba(255, 73, 0, 0.3) 23.87%, rgba(251, 223, 233, 0.3) 50.46%, rgba(253, 191, 219, 0.3) 79.15%, rgba(249, 57, 166, 0.3) 103.64%)`.

## Typography

- **HubSpot Sans** for headings, body text and navigation, weights 300 and 500. Check its license before you use it.
- **HubSpot Serif** for headings, weights 300 and 500. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | HubSpot Serif | 65px | 300 | 1.2 | 0 | 40px |
| Section headline | HubSpot Serif | 40px | 300 | 1.1 | 0 | 32px |
| Card headline | HubSpot Sans | 18px | 500 | 1.56 | 0 | same |
| Running text | HubSpot Sans | 16px | 300 | 1.75 | 0 | same |
| Small text | HubSpot Sans | 14px | 300 | 1.57 | 0 | same |
| Navigation | HubSpot Sans | 12px | 500 | 1.67 | 0 | same |
| Buttons | HubSpot Sans | 18px | 500 | 1.78 | 0 | same |

## Layout

- Content is at most 1220px wide and centered.
- Side margin 16px on large screens, 32px on phones.
- Sections have 32px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 2px, 3px, 4px, 6px, 8px, 12px, 16px, 24px, 32px, 40px and 64px.
- The layout changes at 576px, 600px, 768px, 800px, 900px and 1080px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 2px 4px rgba(33, 51, 67, 0.12)`

## Shapes

- Buttons: 8px radius.
- Cards: 16px radius.
- Radii on the page: 4px, 8px, 16px and full.

## Components

- **Main button:** background #ff4800, text #ffffff, 8px radius, 68px high, 18px weight 500; on hover background #c93700.
- **Second button:** no background, text #ff4800, 8px radius, 68px high, border 2px solid #ff4800, 18px weight 500.
- **Card:** background #ffffff, 16px radius, border 1px solid #e3e3e3, 32px padding.
- **Navigation bar:** 128px high, background #ffffff.

## Do's and Don'ts

- Do keep #ff4800 for the main action on a screen.
- Don't add further colors: the page gets by with the ones above.
- Don't set headlines in bold: the main headline has weight 300.
- Do round buttons by 8px, not more.
- Don't copy this one: main button (#ffffff on #ff4800) has a contrast of 3.4 : 1, below the 4.5 : 1 that WCAG AA asks for small text; with #d7400e as the background it would pass.
- Don't copy this one: second button (#ff4800 on #ffffff) has a contrast of 3.4 : 1, below the 4.5 : 1 that WCAG AA asks for small text; #d7400e would pass.
