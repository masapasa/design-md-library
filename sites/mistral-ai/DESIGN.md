---
version: alpha
name: "Mistral"
description: "Design system of mistral.ai, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#fbfbf8"
  surface: "#f5f4ef"
  inverse: "#151524"
  text: "#18181b"
  muted: "#71717b"
  border: "#e4e3de"
  primary: "#09090b"
  on-primary: "#ffffff"
  accent-1: "#c4001d"
  accent-2: "#ff8204"
  accent-3: "#ff5229"
  accent-4: "#ffaf01"
  dark:
    background: "#101013"
    surface: "#1a1a1e"
    text: "#fafaf4"
    muted: "#a1a1aa"
    border: "#27272b"
    primary: "#f1f1f3"
    on-primary: "#1a1a1e"
typography:
  display:
    fontFamily: ALT Mistral
    fontSize: 96px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: -0.02em
  h2:
    fontFamily: ALT Mistral
    fontSize: 44px
    fontWeight: 500
    lineHeight: 1.18
    letterSpacing: -0.01em
  h3:
    fontFamily: ALT Mistral
    fontSize: 32px
    fontWeight: 500
    lineHeight: 1.25
  body:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: ALT Mistral
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.43
    letterSpacing: 0.02em
  nav:
    fontFamily: ALT Mistral
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: 0.01em
  button:
    fontFamily: ALT Mistral
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: 0.01em
  phone:
    display:
      fontFamily: ALT Mistral
      fontSize: 40px
      fontWeight: 500
      lineHeight: 1
    h2:
      fontFamily: ALT Mistral
      fontSize: 28px
      fontWeight: 500
      lineHeight: 1.18
    h3:
      fontFamily: ALT Mistral
      fontSize: 24px
      fontWeight: 500
      lineHeight: 1.25
rounded:
  none: 0px
  sm: 6px
  md: 8px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  2xl: 40px
  3xl: 128px
  gutter: 40px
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
    height: 49px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    height: 48px
    padding: 0 16px
  card:
    backgroundColor: "{colors.background}"
    rounded: "{rounded.none}"
    padding: 24px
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

# Mistral

## Overview

Mistral has a light interface: cool near-black (#18181b) text on warm off-white (#fbfbf8). Actions are cool near-black (#09090b), so color comes from pictures and small accents. Headlines are set in ALT Mistral, running text in Inter. There is a dark theme too, which follows the visitor's system setting.

Measured with StyleGrab on https://mistral.ai/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#fbfbf8):** warm off-white, the page itself, about 73 % of the page. The site calls it `--color-surface-brand-primary`.
- **Surface (#f5f4ef):** warm very light gray, panels and cards that sit on the page, about 8 % of the page. The site calls it `--color-surface-brand-secondary`.
- **Inverse (#151524):** cool near-black, sections that switch to the opposite tone, about 11 % of the page. The site calls it `--color-black-strong`.
- **Text (#18181b):** cool near-black, headlines and running text. The site calls it `--color-text-primary`.
- **Muted (#71717b):** cool gray, secondary text, captions and labels. The site calls it `--color-text-muted`.
- **Border (#e4e3de):** warm very light gray, hairlines between areas. The site calls it `--color-border-primary`.
- **Primary (#09090b):** cool near-black, the main button and other actions; text on it is #ffffff. The site calls it `--color-action-primary`.
- **Accent 1 (#c4001d):** vivid red, an accent for highlights and illustrations. The site calls it `--color-red-contrast`.
- **Accent 2 (#ff8204):** vivid orange, an accent for highlights and illustrations. The site calls it `--color-orange-medium`.
- **Accent 3 (#ff5229):** vivid red-orange, an accent for highlights and illustrations. The site calls it `--color-orange-500`.
- **Accent 4 (#ffaf01):** vivid amber, an accent for highlights and illustrations. The site calls it `--color-yellow-500`.

### Dark theme

- **Background (#101013):** cool near-black.
- **Surface (#1a1a1e):** cool near-black.
- **Text (#fafaf4):** cool off-white.
- **Muted (#a1a1aa):** cool gray.
- **Border (#27272b):** cool near-black.
- **Primary (#f1f1f3):** very light gray.

## Typography

- **ALT Mistral** for headings and navigation, weight 500. Check its license before you use it.
- **Inter** for body text, weights 400 and 500. It is free on Google Fonts.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | ALT Mistral | 96px | 500 | 1 | -0.02em | 40px |
| Section headline | ALT Mistral | 44px | 500 | 1.18 | -0.01em | 28px |
| Card headline | ALT Mistral | 32px | 500 | 1.25 | 0 | 24px |
| Running text | Inter | 16px | 400 | 1.5 | 0 | same |
| Small text | ALT Mistral | 14px | 500 | 1.43 | 0.02em | same |
| Navigation | ALT Mistral | 16px | 500 | 1.5 | 0.01em | same |
| Buttons | ALT Mistral | 16px | 500 | 1.5 | 0.01em | same |

## Layout

- Side margin 40px on large screens, 16px on phones.
- Sections have 40px of space above and below.
- Distances follow a 8px grid.
- Most used distances: 4px, 8px, 12px, 16px, 18px, 24px, 40px and 128px.
- The layout changes at 640px, 768px, 1024px, 1280px, 1536px and 1808px.

## Elevation & Depth

The design is flat: no drop shadows. Areas are separated by hairlines in #e4e3de.

## Shapes

- Buttons: square.
- Cards: square.
- Radii on the page: 6px, 8px and full.

## Components

- **Main button:** background #09090b, text #ffffff, square, 48px high, 16px weight 500.
- **Card:** background #fbfbf8, square, border 1px solid #e4e3de, 24px padding.
- **Navigation bar:** 49px high, background #fbfbf8, stays at the top while scrolling, bottom line 1px solid #e4e3de.

## Do's and Don'ts

- Do keep #09090b for the main action on a screen.
- Do use the accents (#c4001d, #ff8204, #ff5229 and #ffaf01) in small areas only.
- Do keep headlines at weight 500, not bolder.
- Do tighten large headlines (-0.02em); leave running text at normal spacing.
- Don't add drop shadows.
- Do keep the corners of buttons square.
