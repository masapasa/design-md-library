---
version: alpha
name: "Vue.js"
description: "Design system of vuejs.org, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#f9f9f9"
  text: "#213547"
  muted: "#777777"
  border: "#e8e8e8"
  primary: "#42b883"
  on-primary: "#ffffff"
  dark:
    background: "#1a1a1a"
    surface: "#242424"
    text: "#e3e3e3"
    muted: "#979797"
    border: "#363636"
    primary: "#42b883"
    on-primary: "#213547"
typography:
  display:
    fontFamily: Inter
    fontSize: 76px
    fontWeight: 900
    lineHeight: 1.25
    letterSpacing: -0.02em
  h2:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.02em
  h4:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: 0.013em
  body:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0.013em
  small:
    fontFamily: Inter
    fontSize: 14.4px
    fontWeight: 400
    lineHeight: 1.67
    letterSpacing: 0.014em
  nav:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: 500
    lineHeight: 4.23
  button:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: 0.013em
  code:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.83
  phone:
    display:
      fontFamily: Inter
      fontSize: 48px
      fontWeight: 900
      lineHeight: 1.25
rounded:
  sm: 2px
  md: 8px
  full: 9999px
spacing:
  2xs: 4px
  xs: 8px
  sm: 10px
  md: 18px
  lg: 24px
  xl: 32px
  2xl: 42px
  3xl: 96px
  gutter: 32px
motion:
  state-change:
    duration: 200ms
    timingFunction: ease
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
    height: 55px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    height: 40px
    padding: 8px 48px
  button-primary-hover:
    backgroundColor: "#33a06f"
  button-secondary:
    backgroundColor: "#f1f1f1"
    textColor: "#476582"
    rounded: "{rounded.md}"
    height: 44px
    padding: 8px 18px
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.sm}"
  panel:
    backgroundColor: "{colors.surface}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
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
---

# Vue.js

## Overview

Vue.js has a light interface: navy (#213547) text on white (#ffffff), with green (#42b883) for actions. Everything is set in Inter. There is a dark theme too, which follows the visitor's system setting.

Measured with StyleGrab on https://vuejs.org/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 60 % of the page. The site calls it `--vt-c-bg`.
- **Surface (#f9f9f9):** off-white, panels and cards that sit on the page, about 40 % of the page. The site calls it `--vt-c-bg-soft`.
- **Text (#213547):** navy, headlines and running text. The site calls it `--vt-c-text-1`.
- **Muted (#777777):** gray, secondary text, captions and labels.
- **Border (#e8e8e8):** very light gray, hairlines between areas.
- **Primary (#42b883):** green, the main button and other actions; text on it is #ffffff. The site calls it `--vt-c-brand`.

### Dark theme

- **Background (#1a1a1a):** near-black.
- **Surface (#242424):** near-black.
- **Text (#e3e3e3):** very light gray.
- **Muted (#979797):** gray.
- **Border (#363636):** near-black.
- **Primary (#42b883):** green.

Largest gradient on the page: `linear-gradient(rgb(241, 241, 241), rgb(241, 241, 241)), linear-gradient(45deg, rgb(66, 211, 146), rgb(100, 126, 255))`.

## Typography

- **Inter** for headings, body text, code and navigation, weights 400, 500, 600 and 900. It is free on Google Fonts.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Inter | 76px | 900 | 1.25 | -0.02em | 48px |
| Section headline | Inter | 20px | 600 | 1.2 | -0.02em | same |
| Small headline | Inter | 16px | 500 | 1.5 | 0.013em | same |
| Running text | Inter | 15px | 400 | 1.6 | 0.013em | same |
| Small text | Inter | 14.4px | 400 | 1.67 | 0.014em | same |
| Navigation | Inter | 13px | 500 | 4.23 | 0 | same |
| Buttons | Inter | 16px | 600 | 1.5 | 0.013em | same |
| Code | Inter | 12px | 500 | 1.83 | 0 | same |

## Layout

- Side margin 32px.
- Sections have 96px of space above and below.
- Most used distances: 2px, 4px, 8px, 10px, 12px, 18px, 24px, 28px, 32px, 36px and 42px.
- The layout changes at 640px, 721px, 768px, 960px, 1280px and 1440px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 12px 32px rgba(0, 0, 0, 0.1), 0 2px 6px rgba(0, 0, 0, 0.08)`
- `0 1px 2px rgba(0, 0, 0, 0.04), 0 1px 2px rgba(0, 0, 0, 0.06)`

## Shapes

- Buttons: 8px radius.
- Cards: 2px radius.
- Radii on the page: 2px, 8px and full.

## Motion

Links and buttons change state in `200ms ease`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #42b883, text #ffffff, 8px radius, 40px high, 16px weight 600; on hover background #33a06f.
- **Second button:** background #f1f1f1, text #476582, 8px radius, 44px high, 16px weight 500.
- **Card:** background #f9f9f9, 2px radius.
- **Navigation bar:** 55px high, background #ffffff, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #42b883 for the main action on a screen.
- Don't add further colors: the page gets by with the ones above.
- Do keep headlines heavy (weight 900).
- Do tighten large headlines (-0.02em); leave running text at normal spacing.
- Do round buttons by 8px, not more.
- Don't copy this one: muted text on the page (#777777 on #ffffff) has a contrast of 4.48 : 1, below the 4.5 : 1 that WCAG AA asks for small text; #767676 would pass.
- Don't copy this one: main button (#ffffff on #42b883) has a contrast of 2.5 : 1, below the 4.5 : 1 that WCAG AA asks for small text; with #13875a as the background it would pass.
