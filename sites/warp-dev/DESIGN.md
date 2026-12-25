---
version: alpha
name: "Warp"
description: "Design system of warp.dev, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#fbf9fe"
  surface: "#ffffff"
  text: "#1a1522"
  muted: "#5e5964"
  border: "#e0dee4"
  primary: "#edf872"
  on-primary: "#070707"
  link: "#5744a4"
  accent-1: "#2a1eff"
  accent-2: "#bfbbff"
  accent-3: "#966cf7"
typography:
  display:
    fontFamily: Azeret Semi Mono
    fontSize: 54px
    fontWeight: 400
    lineHeight: 1.18
  h2:
    fontFamily: Azeret Semi Mono
    fontSize: 40px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: -0.04em
  h3:
    fontFamily: Azeret Semi Mono
    fontSize: 21.6px
    fontWeight: 500
    lineHeight: 1.25
  h4:
    fontFamily: Matter
    fontSize: 18px
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: -0.02em
  body:
    fontFamily: Matter
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.55
  small:
    fontFamily: Azeret Semi Mono
    fontSize: 11px
    fontWeight: 400
    lineHeight: 1.5
  nav:
    fontFamily: Matter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  button:
    fontFamily: Azeret Semi Mono
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: 0.035em
  code:
    fontFamily: Azeret Semi Mono
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.5
  phone:
    display:
      fontFamily: Azeret Semi Mono
      fontSize: 34px
      fontWeight: 400
      lineHeight: 1.18
    h2:
      fontFamily: Azeret Semi Mono
      fontSize: 24px
      fontWeight: 500
      lineHeight: 1
    h3:
      fontFamily: Azeret Semi Mono
      fontSize: 18px
      fontWeight: 500
      lineHeight: 1.25
rounded:
  none: 0px
  sm: 4px
  md: 6px
  lg: 8px
  xl: 12px
  full: 9999px
spacing:
  2xs: 4px
  xs: 5px
  sm: 7px
  md: 10px
  lg: 16px
  xl: 24px
  2xl: 32px
  3xl: 56px
motion:
  state-change:
    duration: 300ms
    timingFunction: ease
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
    backgroundColor: "#08090a"
    height: 42px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 36px
    padding: 6px 12px
  button-primary-hover:
    backgroundColor: "#e2ef53"
  button-secondary:
    backgroundColor: "#070707"
    textColor: "{colors.surface}"
    rounded: "{rounded.full}"
    height: 30px
    padding: 6px 16px
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.none}"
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
---

# Warp

## Overview

Warp has a light interface: cool near-black (#1a1522) text on cool off-white (#fbf9fe), with yellow (#edf872) for actions. Headlines are set in Azeret Semi Mono, running text in Matter.

Measured with StyleGrab on https://www.warp.dev/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#fbf9fe):** cool off-white, the page itself, about 67 % of the page.
- **Surface (#ffffff):** white, panels and cards that sit on the page, about 18 % of the page. The site calls it `--card-bg`.
- **Text (#1a1522):** cool near-black, headlines and running text.
- **Muted (#5e5964):** cool dark gray, secondary text, captions and labels.
- **Border (#e0dee4):** cool very light gray, hairlines between areas.
- **Primary (#edf872):** yellow, the main button and other actions; text on it is #070707. The site calls it `--action-lime`.
- **Link (#5744a4):** violet, links in running text.
- **Accent 1 (#2a1eff):** vivid blue, an accent for highlights and illustrations.
- **Accent 2 (#bfbbff):** violet, an accent for highlights and illustrations.
- **Accent 3 (#966cf7):** vivid violet, an accent for highlights and illustrations.

Largest gradient on the page: `radial-gradient(circle at 1px 1px, rgba(26, 21, 34, 0.07) 1px, rgba(0, 0, 0, 0) 0px)`.

## Typography

- **Azeret Semi Mono** for headings and code, weights 400 and 500. Check its license before you use it.
- **Matter** for body text and navigation, weights 400, 500, 600 and 700. It is sold by Displaay. Without a license use DM Sans, which is free on Google Fonts and looks similar.
- **JetBrains Mono** for small parts of the page, weights 400 and 700. It is free on Google Fonts.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Azeret Semi Mono | 54px | 400 | 1.18 | 0 | 34px |
| Section headline | Azeret Semi Mono | 40px | 500 | 1 | -0.04em | 24px |
| Card headline | Azeret Semi Mono | 21.6px | 500 | 1.25 | 0 | 18px |
| Small headline | Matter | 18px | 700 | 1.35 | -0.02em | same |
| Running text | Matter | 13px | 400 | 1.55 | 0 | same |
| Small text | Azeret Semi Mono | 11px | 400 | 1.5 | 0 | same |
| Navigation | Matter | 14px | 400 | 1.5 | 0 | same |
| Buttons | Azeret Semi Mono | 12px | 500 | 1.35 | 0.035em | same |
| Code | Azeret Semi Mono | 13px | 400 | 1.5 | 0 | same |

## Layout

- Sections have 56px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 2px, 4px, 5px, 6px, 7px, 8px, 10px, 12px, 16px, 24px and 32px.
- The layout changes at 640px, 641px, 768px, 1024px, 1280px and 1536px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 1px 1px rgba(0, 0, 0, 0.05)`
- `0 12px 32px -8px rgba(0, 0, 0, 0.28), 0 2px 8px rgba(0, 0, 0, 0.1)`
- `0 1px 3px rgba(0, 0, 0, 0.12)`

## Shapes

- Buttons: fully rounded.
- Cards: square.
- Radii on the page: 4px, 6px, 8px, 12px and full.

## Motion

Links and buttons change state in `300ms ease`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #edf872, text #070707, fully rounded, 36px high, 12px weight 500, capital letters; the page shows it on #000000; on hover background #e2ef53 and border 1px solid #1008ff.
- **Second button:** background #070707, text #ffffff, fully rounded, 30px high, border 1px solid #a1a1aa, 12px weight 500, capital letters.
- **Card:** background #ffffff, square, border 1px solid #e4e3e4.
- **Navigation bar:** 42px high, background #08090a, bottom line 1px solid #424647.

## Do's and Don'ts

- Do keep #edf872 for the main action on a screen.
- Do use the accents (#2a1eff, #bfbbff and #966cf7) in small areas only.
- Don't set headlines in bold: the main headline has weight 400.
- Do make buttons fully rounded.
