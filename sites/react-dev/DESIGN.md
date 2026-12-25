---
version: alpha
name: "React"
description: "Design system of react.dev, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  text: "#404756"
  heading: "#23272f"
  muted: "#5e687e"
  border: "#ebebeb"
  primary: "#087ea4"
  on-primary: "#ffffff"
  accent-1: "#6f42c1"
  accent-2: "#58c4dc"
  accent-3: "#005cc5"
  accent-4: "#d73a49"
  accent-5: "#032f62"
  dark:
    background: "#23272f"
    surface: "#16181d"
    inverse: "#ffffff"
    text: "#ebecf0"
    heading: "#f6f7f9"
    muted: "#77b7d7"
    border: "#20242b"
    primary: "#58c4dc"
    on-primary: "#23272f"
typography:
  display:
    fontFamily: Optimistic Display
    fontSize: 52px
    fontWeight: 600
    lineHeight: 1.38
  h2:
    fontFamily: Optimistic Display
    fontSize: 52px
    fontWeight: 600
    lineHeight: 1.15
  h3:
    fontFamily: Optimistic Text
    fontSize: 28px
    fontWeight: 600
    lineHeight: 1.38
  body:
    fontFamily: Optimistic Text
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: Optimistic Text
    fontSize: 15px
    fontWeight: 700
    lineHeight: 1.25
  nav:
    fontFamily: Optimistic Text
    fontSize: 15px
    fontWeight: 500
    lineHeight: 2
  button:
    fontFamily: Optimistic Text
    fontSize: 17px
    fontWeight: 700
    lineHeight: 1.38
  code:
    fontFamily: Source Code Pro
    fontSize: 13.6px
    fontWeight: 400
    lineHeight: 1.76
  phone:
    display:
      fontFamily: Optimistic Display
      fontSize: 40px
      fontWeight: 600
      lineHeight: 1.38
    h2:
      fontFamily: Optimistic Display
      fontSize: 40px
      fontWeight: 600
      lineHeight: 1.15
    h3:
      fontFamily: Optimistic Text
      fontSize: 20px
      fontWeight: 600
      lineHeight: 1.38
    body:
      fontFamily: Optimistic Text
      fontSize: 17px
      fontWeight: 400
      lineHeight: 1.5
rounded:
  sm: 6px
  md: 8px
  lg: 16px
  xl: 24px
  full: 9999px
spacing:
  2xs: 4px
  xs: 6px
  sm: 8px
  md: 10px
  lg: 16px
  xl: 20px
  2xl: 40px
  3xl: 128px
  gutter: 48px
  container: 1280px
motion:
  state-change:
    duration: 150ms
    timingFunction: cubic-bezier(0.4, 0, 0.2, 1)
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
  heading:
    textColor: "{colors.heading}"
    typography: "{typography.h2}"
  caption:
    textColor: "{colors.muted}"
    typography: "{typography.small}"
  navigation:
    backgroundColor: "{colors.background}"
    height: 64px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 47px
    padding: 12px 24px
  button-secondary:
    textColor: "{colors.heading}"
    rounded: "{rounded.full}"
    height: 47px
    padding: 12px 24px
  card:
    backgroundColor: "{colors.background}"
    rounded: "{rounded.lg}"
  input:
    backgroundColor: "#ebecf0"
    textColor: "{colors.heading}"
    rounded: "{rounded.full}"
    height: 40px
    padding: 0 44px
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
  inverse-section-dark:
    backgroundColor: "{colors.dark.inverse}"
---

# React

## Overview

React has a light interface: cool dark gray (#404756) text on white (#ffffff), with cyan (#087ea4) for actions. Headlines are set in Optimistic Display, running text in Optimistic Text. There is a dark theme too, which follows the visitor's system setting.

Measured with StyleGrab on https://react.dev/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 97 % of the page. The site calls it `--docsearch-hit-background`.
- **Text (#404756):** cool dark gray, headlines and running text.
- **Heading (#23272f):** cool near-black, headlines.
- **Muted (#5e687e):** muted blue, secondary text, captions and labels.
- **Border (#ebebeb):** very light gray, hairlines between areas.
- **Primary (#087ea4):** cyan, the main button and other actions; text on it is #ffffff. The site calls it `--docsearch-highlight-color`.
- **Accent 1 (#6f42c1):** vivid violet, an accent for highlights and illustrations.
- **Accent 2 (#58c4dc):** cyan, an accent for highlights and illustrations.
- **Accent 3 (#005cc5):** vivid blue, an accent for highlights and illustrations.
- **Accent 4 (#d73a49):** vivid red, an accent for highlights and illustrations.
- **Accent 5 (#032f62):** navy, an accent for highlights and illustrations.

### Dark theme

- **Background (#23272f):** cool near-black.
- **Surface (#16181d):** cool near-black.
- **Inverse (#ffffff):** white.
- **Text (#ebecf0):** cool very light gray.
- **Heading (#f6f7f9):** off-white.
- **Muted (#77b7d7):** blue.
- **Border (#20242b):** cool near-black.
- **Primary (#58c4dc):** cyan.

Largest gradient on the page: `conic-gradient(from 90deg at -10% 100%, rgb(188, 193, 205) 0deg, rgb(188, 193, 205) 90deg, rgb(255, 255, 255) 360deg)`.

## Typography

- **Optimistic Text** for headings, body text and navigation, weights 400, 500, 600 and 700. Check its license before you use it.
- **Source Code Pro** for code, weight 400. It is free on Google Fonts.
- **Optimistic Display** for headings, weights 400 and 600. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Optimistic Display | 52px | 600 | 1.38 | 0 | 40px |
| Section headline | Optimistic Display | 52px | 600 | 1.15 | 0 | 40px |
| Card headline | Optimistic Text | 28px | 600 | 1.38 | 0 | 20px |
| Running text | Optimistic Text | 20px | 400 | 1.5 | 0 | 17px |
| Small text | Optimistic Text | 15px | 700 | 1.25 | 0 | same |
| Navigation | Optimistic Text | 15px | 500 | 2 | 0 | same |
| Buttons | Optimistic Text | 17px | 700 | 1.38 | 0 | same |
| Code | Source Code Pro | 13.6px | 400 | 1.76 | 0 | same |

## Layout

- Content is at most 1280px wide and centered.
- Side margin 48px on large screens, 20px on phones.
- Sections have 80px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 2px, 4px, 6px, 8px, 10px, 12px, 16px, 20px, 24px, 40px and 128px.
- The layout changes at 374px, 640px, 768px, 1024px, 1280px and 1919px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 16px 32px -16px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(0, 0, 0, 0.1)`
- `0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)`

## Shapes

- Buttons: fully rounded.
- Cards: 16px radius.
- Text fields: fully rounded.
- Radii on the page: 6px, 8px, 16px, 24px and full.

## Motion

Links and buttons change state in `150ms cubic-bezier(0.4, 0, 0.2, 1)`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #087ea4, text #ffffff, fully rounded, 47px high, 17px weight 700.
- **Second button:** no background, text #23272f, fully rounded, 47px high, border 1px solid #bcc1cd, 17px weight 700.
- **Card:** background #ffffff, 16px radius, border 1px solid #e6e6e6, shadow `0 16px 32px -16px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(0, 0, 0, 0.1)`.
- **Text field:** background #ebecf0, fully rounded, 40px high.
- **Navigation bar:** 64px high, background #ffffff, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #087ea4 for the main action on a screen.
- Do use the accents (#6f42c1, #58c4dc, #005cc5, #d73a49 and #032f62) in small areas only.
- Do keep headlines at weight 600, not bolder.
- Do make buttons fully rounded.
- Don't copy this one: placeholder in a field (#9ca3af on #ebecf0) has a contrast of 2.15 : 1, below the 4.5 : 1 that WCAG AA asks for small text; #646a75 would pass.
