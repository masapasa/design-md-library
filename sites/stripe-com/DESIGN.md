---
version: alpha
name: "Stripe"
description: "Design system of stripe.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#f8fafd"
  text: "#061b31"
  muted: "#50617a"
  border: "#e5edf5"
  primary: "#533afd"
  on-primary: "#ffffff"
  link: "#061b31"
  accent-1: "#81b81a"
  accent-2: "#8087ff"
  accent-3: "#ff6118"
  accent-4: "#ce0045"
  accent-5: "#2d2564"
typography:
  display:
    fontFamily: Söhne
    fontSize: 48px
    fontWeight: 300
    lineHeight: 1.15
    letterSpacing: -0.02em
  h2:
    fontFamily: Söhne
    fontSize: 32px
    fontWeight: 300
    lineHeight: 1.1
    letterSpacing: -0.02em
  h3:
    fontFamily: Söhne
    fontSize: 26px
    fontWeight: 300
    lineHeight: 1.12
    letterSpacing: -0.01em
  h4:
    fontFamily: Söhne
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.4
  body:
    fontFamily: Söhne
    fontSize: 16px
    fontWeight: 300
    lineHeight: 1.4
  small:
    fontFamily: Söhne
    fontSize: 11px
    fontWeight: 400
    lineHeight: 1.4
  nav:
    fontFamily: Söhne
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1
  button:
    fontFamily: Söhne
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1
  phone:
    display:
      fontFamily: Söhne
      fontSize: 34px
      fontWeight: 300
      lineHeight: 1.15
    h2:
      fontFamily: Söhne
      fontSize: 22px
      fontWeight: 300
      lineHeight: 1.1
    h3:
      fontFamily: Söhne
      fontSize: 20px
      fontWeight: 300
      lineHeight: 1.12
rounded:
  sm: 2px
  md: 4px
  lg: 6px
  full: 9999px
spacing:
  xs: 4px
  sm: 6px
  md: 8px
  lg: 10px
  xl: 14px
  2xl: 20px
  3xl: 32px
  gutter: 16px
motion:
  state-change:
    duration: 300ms
    timingFunction: cubic-bezier(0.25, 1, 0.5, 1)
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
    height: 76px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    height: 48px
    padding: 16px 24px
  button-primary-hover:
    backgroundColor: "#4032c8"
  button-secondary:
    backgroundColor: "{colors.background}"
    textColor: "{colors.primary}"
    rounded: "{rounded.md}"
    height: 48px
    padding: 15px 24px
  card:
    backgroundColor: "#fcfdfe"
    rounded: "{rounded.lg}"
    padding: 20px
  panel:
    backgroundColor: "{colors.surface}"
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

# Stripe

## Overview

Stripe has a light interface: navy (#061b31) text on white (#ffffff), with vivid indigo (#533afd) for actions. Everything is set in Söhne.

Measured with StyleGrab on https://stripe.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 98 % of the page. The site calls it `--hds-color-util-white`.
- **Surface (#f8fafd):** cool off-white, panels and cards that sit on the page, about 1 % of the page. The site calls it `--hds-color-util-bg-quiet`.
- **Text (#061b31):** navy, headlines and running text. The site calls it `--hds-color-text-solid`.
- **Muted (#50617a):** muted blue, secondary text, captions and labels. The site calls it `--hds-color-text-soft`.
- **Border (#e5edf5):** cool very light gray, hairlines between areas. The site calls it `--hds-canary-ui-mini-stroke`.
- **Primary (#533afd):** vivid indigo, the main button and other actions; text on it is #ffffff. The site calls it `--hds-color-core-brand-600`.
- **Link (#061b31):** navy, links in running text. The site calls it `--hds-color-text-solid`.
- **Accent 1 (#81b81a):** vivid lime green, an accent for highlights and illustrations.
- **Accent 2 (#8087ff):** vivid indigo, an accent for highlights and illustrations.
- **Accent 3 (#ff6118):** vivid red-orange, an accent for highlights and illustrations. The site calls it `--hds-color-core-orange-350`.
- **Accent 4 (#ce0045):** vivid red, an accent for highlights and illustrations.
- **Accent 5 (#2d2564):** deep indigo, an accent for highlights and illustrations.

Largest gradient on the page: `radial-gradient(102.83% 103.24% at 49.98% 104.51%, rgb(255, 180, 81), rgb(239, 198, 128) 16.73%, rgb(180, 216, 255) 33.03%, rgb(210, 232, 255) 43.38%, rgb(250, 253, 255) 59.16%, rgb(253, 254, 255) 76.24%, rgb(248, 250, 253))`.

## Typography

- **Söhne** for headings, body text and navigation, weights 300 and 400. It is sold by Klim Type Foundry. Without a license use Inter, which is free on Google Fonts and looks similar.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Söhne | 48px | 300 | 1.15 | -0.02em | 34px |
| Section headline | Söhne | 32px | 300 | 1.1 | -0.02em | 22px |
| Card headline | Söhne | 26px | 300 | 1.12 | -0.01em | 20px |
| Small headline | Söhne | 16px | 400 | 1.4 | 0 | same |
| Running text | Söhne | 16px | 300 | 1.4 | 0 | same |
| Small text | Söhne | 11px | 400 | 1.4 | 0 | same |
| Navigation | Söhne | 14px | 400 | 1 | 0 | same |
| Buttons | Söhne | 16px | 400 | 1 | 0 | same |

## Layout

- Side margin 16px.
- Distances follow a 4px grid.
- Most used distances: 2px, 4px, 6px, 8px, 10px, 12px, 14px, 16px, 20px, 24px and 32px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 15px 35px rgba(23, 23, 23, 0.08)`
- `0 3px 6px rgba(23, 23, 23, 0.06)`
- `0 16px 32px rgba(50, 50, 93, 0.12)`

## Shapes

- Buttons: 4px radius.
- Cards: 6px radius.
- Radii on the page: 2px, 4px, 6px and full.

## Motion

Links and buttons change state in `300ms cubic-bezier(0.25, 1, 0.5, 1)`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #533afd, text #ffffff, 4px radius, 48px high, 16px weight 400; on hover background #4032c8.
- **Second button:** background #ffffff, text #533afd, 4px radius, 48px high, border 1px solid #b9b9f9, 16px weight 400; the page shows it on a picture.
- **Card:** background #fcfdfe, 6px radius, shadow `0 15px 35px rgba(23, 23, 23, 0.08)`, 20px padding.
- **Navigation bar:** 76px high, background #ffffff.

## Do's and Don'ts

- Do keep #533afd for the main action on a screen.
- Do use the accents (#81b81a, #8087ff, #ff6118, #ce0045 and #2d2564) in small areas only.
- Don't set headlines in bold: the main headline has weight 300.
- Do tighten large headlines (-0.02em); leave running text at normal spacing.
- Do round buttons by 4px, not more.
