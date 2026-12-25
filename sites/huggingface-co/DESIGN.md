---
version: alpha
name: "Hugging Face"
description: "Design system of huggingface.co, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  text: "#000000"
  muted: "#6a7282"
  border: "#f3f4f6"
  primary: "#101828"
  on-primary: "#ffffff"
  dark:
    background: "#0b0f19"
    surface: "#0f1422"
    text: "#e5e7eb"
    heading: "#ffffff"
    muted: "#99a1af"
    border: "#141c2e"
    primary: "#ffffff"
    on-primary: "#000000"
typography:
  display:
    fontFamily: Source Sans 3
    fontSize: 48px
    fontWeight: 700
    lineHeight: 1
  h2:
    fontFamily: Source Sans 3
    fontSize: 30px
    fontWeight: 700
    lineHeight: 1.2
  h3:
    fontFamily: Source Sans 3
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.4
  h4:
    fontFamily: Source Sans 3
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.25
  body:
    fontFamily: Source Sans 3
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: IBM Plex Mono
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.6
  nav:
    fontFamily: Source Sans 3
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  button:
    fontFamily: Source Sans 3
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1
  code:
    fontFamily: IBM Plex Mono
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.33
  phone:
    display:
      fontFamily: Source Sans 3
      fontSize: 36px
      fontWeight: 700
      lineHeight: 1
rounded:
  sm: 6px
  md: 8px
  lg: 12px
  xl: 25.6px
  full: 9999px
spacing:
  2xs: 4px
  xs: 6px
  sm: 8px
  md: 10px
  lg: 14px
  xl: 24px
  2xl: 32px
  3xl: 73px
motion:
  state-change:
    duration: 150ms
    timingFunction: cubic-bezier(0.4, 0, 0.2, 1)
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
    height: 65px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 30px
    padding: 4px 12px
  button-secondary:
    backgroundColor: "{colors.text}"
    textColor: "{colors.background}"
    rounded: "{rounded.md}"
    height: 34px
    padding: 4px 14px
  card:
    backgroundColor: "{colors.background}"
    rounded: "{rounded.xl}"
    padding: 24px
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
  heading-dark:
    textColor: "{colors.dark.heading}"
---

# Hugging Face

## Overview

Hugging Face has a light interface: black (#000000) text on white (#ffffff), with cool near-black (#101828) for actions. Everything is set in Source Sans 3. There is a dark theme too, which follows the visitor's system setting.

Measured with StyleGrab on https://huggingface.co/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 97 % of the page. The site calls it `--color-white`.
- **Text (#000000):** black, headlines and running text. The site calls it `--color-black`.
- **Muted (#6a7282):** cool gray, secondary text, captions and labels. The site calls it `--color-gray-500`.
- **Border (#f3f4f6):** very light gray, hairlines between areas. The site calls it `--color-gray-100`.
- **Primary (#101828):** cool near-black, the main button and other actions; text on it is #ffffff. The site calls it `--color-gray-900`.

### Dark theme

- **Background (#0b0f19):** cool near-black.
- **Surface (#0f1422):** cool near-black.
- **Text (#e5e7eb):** cool very light gray.
- **Heading (#ffffff):** white.
- **Muted (#99a1af):** cool gray.
- **Border (#141c2e):** navy.
- **Primary (#ffffff):** white.

Largest gradient on the page: `linear-gradient(oklab(0.656 0.239812 -0.0239026 / 0.1) 0%, rgb(255, 255, 255) 50%, oklab(0.585 0.0288678 -0.231205 / 0.1) 100%)`.

## Typography

- **Source Sans 3** for headings, body text and navigation, weights 400, 600 and 700. It is free on Google Fonts.
- **IBM Plex Mono** for code, weight 400. It is free on Google Fonts.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Source Sans 3 | 48px | 700 | 1 | 0 | 36px |
| Section headline | Source Sans 3 | 30px | 700 | 1.2 | 0 | same |
| Card headline | Source Sans 3 | 20px | 600 | 1.4 | 0 | same |
| Small headline | Source Sans 3 | 16px | 600 | 1.25 | 0 | same |
| Running text | Source Sans 3 | 16px | 400 | 1.5 | 0 | same |
| Small text | IBM Plex Mono | 15px | 400 | 1.6 | 0 | same |
| Navigation | Source Sans 3 | 16px | 400 | 1.5 | 0 | same |
| Buttons | Source Sans 3 | 16px | 400 | 1 | 0 | same |
| Code | IBM Plex Mono | 12px | 400 | 1.33 | 0 | same |

## Layout

- Most used distances: 2px, 4px, 6px, 8px, 10px, 12px, 14px, 16px, 24px, 32px and 73px.
- The layout changes at 540px, 640px, 768px, 1024px, 1280px and 1536px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 1px 2px rgba(0, 0, 0, 0.05)`
- `0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)`
- `inset 0 2px 4px rgba(0, 0, 0, 0.05)`

## Shapes

- Buttons: fully rounded.
- Cards: 25.6px radius.
- Radii on the page: 6px, 8px, 12px, 25.6px and full.

## Motion

Links and buttons change state in `150ms cubic-bezier(0.4, 0, 0.2, 1)`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #101828, text #ffffff, fully rounded, 30px high, 16px weight 400.
- **Second button:** background #000000, text #ffffff, 8px radius, 34px high, 16px weight 400.
- **Card:** background #ffffff, 25.6px radius, border 1px solid #f3f4f6, shadow `0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)`, 24px padding.
- **Navigation bar:** 65px high, background #ffffff.

## Do's and Don'ts

- Do keep #101828 for the main action on a screen.
- Don't add further colors: the page gets by with the ones above.
- Do keep headlines heavy (weight 700).
- Do make buttons fully rounded.
