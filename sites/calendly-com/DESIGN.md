---
version: alpha
name: "Calendly"
description: "Design system of calendly.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#fcfbf8"
  surface: "#e4e6e9"
  text: "#071a31"
  muted: "#5f6d77"
  border: "#d8dce0"
  primary: "#071a31"
  on-primary: "#fcfbf8"
  accent-1: "#6bb1ff"
  dark:
    background: "#071a31"
    surface: "#13253b"
    inverse: "#e4e6e9"
    text: "#fcfbf8"
    muted: "#5f6d77"
typography:
  display:
    fontFamily: Calendly Sans
    fontSize: 72px
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: -0.028em
  h2:
    fontFamily: Calendly Sans
    fontSize: 60px
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: -0.033em
  h3:
    fontFamily: Calendly Sans
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.4
  body:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.4
  small:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.4
  nav:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.4
  button:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.4
  phone:
    display:
      fontFamily: Calendly Sans
      fontSize: 40px
      fontWeight: 500
      lineHeight: 1.1
    h2:
      fontFamily: Calendly Sans
      fontSize: 28px
      fontWeight: 500
      lineHeight: 1.1
    h3:
      fontFamily: Calendly Sans
      fontSize: 18px
      fontWeight: 500
      lineHeight: 1.4
    body:
      fontFamily: Geist
      fontSize: 14px
      fontWeight: 400
      lineHeight: 1.4
rounded:
  xs: 8px
  sm: 16px
  md: 20px
  lg: 24px
  xl: 48px
  full: 9999px
spacing:
  2xs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 40px
  3xl: 56px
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
    height: 68px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    height: 48px
    padding: 12px 16px
  button-secondary:
    textColor: "{colors.text}"
    rounded: "{rounded.sm}"
    height: 48px
    padding: 12px 16px
  card:
    backgroundColor: "#ffffff"
    rounded: "{rounded.xl}"
    padding: 32px
  panel:
    backgroundColor: "{colors.surface}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
  highlight-1:
    backgroundColor: "{colors.accent-1}"
  page-dark:
    backgroundColor: "{colors.dark.background}"
    textColor: "{colors.dark.text}"
  panel-dark:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.muted}"
  inverse-section-dark:
    backgroundColor: "{colors.dark.inverse}"
---

# Calendly

## Overview

Calendly has a light interface: navy (#071a31) text on warm off-white (#fcfbf8). Actions are navy (#071a31), so color comes from pictures and small accents. Headlines are set in Calendly Sans, running text in Geist. There is a dark theme too in the style sheet, shown with a "dark" class.

Measured with StyleGrab on https://calendly.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#fcfbf8):** warm off-white, the page itself, about 82 % of the page. The site calls it `--color-surface-bg-primary`.
- **Surface (#e4e6e9):** cool very light gray, panels and cards that sit on the page, about 8 % of the page. The site calls it `--color-ash`.
- **Text (#071a31):** navy, headlines and running text. The site calls it `--color-text-primary`.
- **Muted (#5f6d77):** cool dark gray, secondary text, captions and labels. The site calls it `--color-text-secondary`.
- **Border (#d8dce0):** cool light gray, hairlines between areas. The site calls it `--color-border-subtle`.
- **Primary (#071a31):** navy, the main button and other actions; text on it is #fcfbf8. The site calls it `--color-action-primary-bg`.
- **Accent 1 (#6bb1ff):** blue, an accent for highlights and illustrations. The site calls it `--color-cornflower`.

### Dark theme

- **Background (#071a31):** navy.
- **Surface (#13253b):** navy.
- **Inverse (#e4e6e9):** cool very light gray.
- **Text (#fcfbf8):** warm off-white.
- **Muted (#5f6d77):** cool dark gray.

## Typography

- **Geist** for body text and navigation, weights 400, 500 and 600. It is free on Google Fonts.
- **Calendly Sans** for headings, weight 500. Check its license before you use it.
- **Wulkan Text** for small parts of the page, weight 500. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Calendly Sans | 72px | 500 | 1.1 | -0.028em | 40px |
| Section headline | Calendly Sans | 60px | 500 | 1.1 | -0.033em | 28px |
| Card headline | Calendly Sans | 20px | 500 | 1.4 | 0 | 18px |
| Running text | Geist | 16px | 400 | 1.4 | 0 | 14px |
| Small text | Geist | 14px | 400 | 1.4 | 0 | same |
| Navigation | Geist | 14px | 500 | 1.4 | 0 | same |
| Buttons | Geist | 14px | 400 | 1.4 | 0 | same |

## Layout

- Side margin 24px on large screens, 16px on phones.
- Sections have 120px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 4px, 8px, 12px, 16px, 24px, 32px, 40px, 48px, 56px, 64px and 120px.
- The layout changes at 480px, 640px, 768px, 769px, 1024px and 1280px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 4px 5px rgba(95, 109, 119, 0.04), 0 10px 15px rgba(95, 109, 119, 0.04), 0 40px 50px rgba(95, 109, 119, 0.1)`
- `0 20px 48px -12px rgba(11, 53, 88, 0.16)`

## Shapes

- Buttons: 16px radius.
- Cards: 48px radius.
- Radii on the page: 8px, 16px, 20px, 24px, 48px and full.

## Motion

Links and buttons change state in `150ms cubic-bezier(0.4, 0, 0.2, 1)`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #071a31, text #fcfbf8, 16px radius, 48px high, 14px weight 400.
- **Second button:** no background, text #071a31, 16px radius, 48px high, border 1px solid #071a31, 14px weight 400.
- **Card:** background #ffffff, 48px radius, 32px padding.
- **Navigation bar:** 68px high, background #fcfbf8, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #071a31 for the main action on a screen.
- Do use the accents (#6bb1ff) in small areas only.
- Do keep headlines at weight 500, not bolder.
- Do tighten large headlines (-0.028em); leave running text at normal spacing.
- Do round buttons by 16px, not more.
