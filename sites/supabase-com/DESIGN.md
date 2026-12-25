---
version: alpha
name: "Supabase"
description: "Design system of supabase.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#fdfdfd"
  text: "#030303"
  muted: "#696969"
  border: "#e8e8e8"
  primary: "#0e7e4e"
  on-primary: "#fafcfb"
  accent-1: "#15593b"
  accent-2: "#6b35dc"
  dark:
    background: "#131413"
    surface: "#181a19"
    text: "#ffffff"
    heading: "#edefee"
    muted: "#989a99"
    border: "#242524"
    primary: "#006338"
    on-primary: "#edefee"
typography:
  display:
    fontFamily: Manrope
    fontSize: 46px
    fontWeight: 500
    lineHeight: 1
  h2:
    fontFamily: Manrope
    fontSize: 34px
    fontWeight: 600
    lineHeight: 1.2
  h3:
    fontFamily: Manrope
    fontSize: 22px
    fontWeight: 450
    lineHeight: 1.38
  body:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: 450
    lineHeight: 1.5
  small:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 450
    lineHeight: 1.43
  nav:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.5
  button:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.43
  code:
    fontFamily: Source Code Pro
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.7
  phone:
    display:
      fontFamily: Manrope
      fontSize: 34px
      fontWeight: 500
      lineHeight: 1
    h2:
      fontFamily: Manrope
      fontSize: 25.6px
      fontWeight: 600
      lineHeight: 1.2
rounded:
  xs: 5.3px
  sm: 8px
  md: 9.3px
  lg: 10.7px
  xl: 21.3px
  full: 9999px
spacing:
  2xs: 4px
  xs: 6px
  sm: 8px
  md: 10px
  lg: 16px
  xl: 20px
  2xl: 32px
  3xl: 40px
  gutter: 24px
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
    height: 56px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    height: 38px
    padding: 8px 16px
  button-secondary:
    textColor: "#464646"
    rounded: "{rounded.full}"
    height: 30px
    padding: 6px 12px
  card:
    backgroundColor: "#ffffff"
    rounded: "{rounded.xl}"
    padding: 24px
  input:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    rounded: "{rounded.sm}"
    height: 33px
    padding: 0 8px
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
  highlight-1:
    backgroundColor: "{colors.accent-1}"
  highlight-2:
    backgroundColor: "{colors.accent-2}"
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

# Supabase

## Overview

Supabase has a light interface: near-black (#030303) text on off-white (#fdfdfd), with green (#0e7e4e) for actions. Headlines are set in Manrope, running text in Inter. There is a dark theme too, which follows the visitor's system setting.

Measured with StyleGrab on https://supabase.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#fdfdfd):** off-white, the page itself, about 98 % of the page. The site calls it `--background`.
- **Text (#030303):** near-black, headlines and running text.
- **Muted (#696969):** dark gray, secondary text, captions and labels.
- **Border (#e8e8e8):** very light gray, hairlines between areas. The site calls it `--color-gray-500`.
- **Primary (#0e7e4e):** green, the main button and other actions; text on it is #fafcfb. The site calls it `--primary`.
- **Accent 1 (#15593b):** green, an accent for highlights and illustrations. The site calls it `--code-token-constant`.
- **Accent 2 (#6b35dc):** vivid violet, an accent for highlights and illustrations.

### Dark theme

- **Background (#131413):** near-black.
- **Surface (#181a19):** warm near-black.
- **Text (#ffffff):** white.
- **Heading (#edefee):** very light gray.
- **Muted (#989a99):** gray.
- **Border (#242524):** near-black.
- **Primary (#006338):** green.

Largest gradient on the page: `linear-gradient(oklch(0.1 0 337.5 / 0.0812725) 0px, oklab(0.1 0 0 / 0.0406362) 100%)`.

## Typography

- **Inter** for body text and navigation, weights 450 and 500. It is free on Google Fonts.
- **Manrope** for headings, weights 450, 500 and 600. It is free on Google Fonts.
- **Source Code Pro** for code, weight 500. It is free on Google Fonts.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Manrope | 46px | 500 | 1 | 0 | 34px |
| Section headline | Manrope | 34px | 600 | 1.2 | 0 | 25.6px |
| Card headline | Manrope | 22px | 450 | 1.38 | 0 | same |
| Running text | Inter | 15px | 450 | 1.5 | 0 | same |
| Small text | Inter | 14px | 450 | 1.43 | 0 | same |
| Navigation | Inter | 13px | 500 | 1.5 | 0 | same |
| Buttons | Inter | 14px | 500 | 1.43 | 0 | same |
| Code | Source Code Pro | 13px | 500 | 1.7 | 0 | same |

## Layout

- Side margin 24px.
- Sections have 96px of space above and below.
- Distances follow a 8px grid.
- Most used distances: 4px, 6px, 8px, 10px, 12px, 16px, 20px, 24px, 32px, 40px and 96px.
- The layout changes at 480px, 640px, 768px, 1024px, 1280px and 1536px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)`
- `0 1px 3px rgba(0, 0, 0, 0.04), inset 0 1px 0 rgba(0, 0, 0, 0.03), inset 0 0 0 1px rgba(0, 0, 0, 0.04), inset 0 -1px 0 rgba(0, 0, 0, 0.04), inset 0 0 0 1px rgba(0, 0, 0, 0.07)`
- `0 1px 3px rgba(0, 0, 0, 0.04), inset 0 1px 0 rgba(0, 0, 0, 0.03), inset 0 0 0 1px rgba(0, 0, 0, 0.04), inset 0 0 0 1px rgba(0, 0, 0, 0.07)`

## Shapes

- Buttons: 9.3px radius.
- Cards: 21.3px radius.
- Text fields: 8px radius.
- Radii on the page: 5.3px, 8px, 9.3px, 10.7px, 21.3px and full.

## Motion

Links and buttons change state in `150ms cubic-bezier(0.4, 0, 0.2, 1)`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #0e7e4e, text #fafcfb, 9.3px radius, 38px high, border 1px solid #0d794b, 14px weight 500.
- **Second button:** no background, text #464646, fully rounded, 30px high, border 1px solid #eaeaea, 12px weight 450.
- **Card:** background #ffffff, 21.3px radius, border 1px solid #eaeaea, 24px padding.
- **Text field:** background #fdfdfd, 8px radius, 33px high, border 1px solid #d8d8d8.
- **Navigation bar:** 56px high, background #fdfdfd, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #0e7e4e for the main action on a screen.
- Do use the accents (#15593b and #6b35dc) in small areas only.
- Do keep headlines at weight 500, not bolder.
- Do round buttons by 9.3px, not more.
