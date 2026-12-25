---
version: alpha
name: "shadcn/ui"
description: "Design system of ui.shadcn.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#f5f5f5"
  text: "#0a0a0a"
  heading: "#000000"
  muted: "#737373"
  border: "#f3f3f3"
  primary: "#171717"
  on-primary: "#fafafa"
  dark:
    background: "#0a0a0a"
    surface: "#171717"
    text: "#fafafa"
    heading: "#e5e5e5"
    muted: "#a1a1a1"
    border: "#222222"
    primary: "#e5e5e5"
    on-primary: "#171717"
typography:
  display:
    fontFamily: Geist
    fontSize: 48px
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: -0.05em
  h2:
    fontFamily: Geist
    fontSize: 30px
    fontWeight: 600
    lineHeight: 1.2
  h3:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.33
  body:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.43
  small:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.33
  nav:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.43
  button:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.43
  phone:
    display:
      fontFamily: Geist
      fontSize: 30px
      fontWeight: 600
      lineHeight: 1.1
rounded:
  sm: 6px
  md: 10px
  lg: 18px
  xl: 24px
  full: 9999px
spacing:
  xs: 4px
  sm: 6px
  md: 8px
  lg: 10px
  xl: 14px
  2xl: 20px
  3xl: 80px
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
    height: 32px
    padding: 0 12px
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    rounded: "{rounded.full}"
    height: 36px
    padding: 0 12px
  card:
    backgroundColor: "{colors.background}"
    rounded: "{rounded.xl}"
    padding: 20px
  input:
    backgroundColor: "#ebebeb"
    textColor: "{colors.text}"
    rounded: "{rounded.full}"
    height: 32px
    padding: 0 10px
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
  heading-dark:
    textColor: "{colors.dark.heading}"
---

# shadcn/ui

## Overview

shadcn/ui has a light interface: near-black (#0a0a0a) text on white (#ffffff). Actions are near-black (#171717), so color comes from pictures and small accents. Everything is set in Geist. There is a dark theme too, which follows the visitor's system setting.

Measured with StyleGrab on https://ui.shadcn.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 67 % of the page. The site calls it `--background`.
- **Surface (#f5f5f5):** off-white, panels and cards that sit on the page, about 18 % of the page. The site calls it `--muted`.
- **Text (#0a0a0a):** near-black, headlines and running text. The site calls it `--color-neutral-950`.
- **Heading (#000000):** black, headlines. The site calls it `--primary`.
- **Muted (#737373):** gray, secondary text, captions and labels. The site calls it `--muted-foreground`.
- **Border (#f3f3f3):** very light gray, hairlines between areas.
- **Primary (#171717):** near-black, the main button and other actions; text on it is #fafafa. The site calls it `--sidebar-primary`.

### Dark theme

- **Background (#0a0a0a):** near-black.
- **Surface (#171717):** near-black.
- **Text (#fafafa):** off-white.
- **Heading (#e5e5e5):** very light gray.
- **Muted (#a1a1a1):** gray.
- **Border (#222222):** near-black.
- **Primary (#e5e5e5):** very light gray.

Largest gradient on the page: `linear-gradient(lab(100 0 0) 0%, lab(96.52 -0.0000298023 0.0000119209) 50%, rgba(0, 0, 0, 0) 100%)`.

## Typography

- **Geist** for headings, body text and navigation, weights 400, 500 and 600. It is free on Google Fonts.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Geist | 48px | 600 | 1.1 | -0.05em | 30px |
| Section headline | Geist | 30px | 600 | 1.2 | 0 | same |
| Card headline | Geist | 24px | 600 | 1.33 | 0 | same |
| Running text | Geist | 14px | 400 | 1.43 | 0 | same |
| Small text | Geist | 12px | 500 | 1.33 | 0 | same |
| Navigation | Geist | 14px | 500 | 1.43 | 0 | same |
| Buttons | Geist | 14px | 500 | 1.43 | 0 | same |

## Layout

- Side margin 24px.
- Sections have 80px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 4px, 6px, 8px, 10px, 12px, 14px, 16px, 20px and 24px.
- The layout changes at 640px, 768px, 1024px, 1280px, 1536px and 1600px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 0 0 1px rgba(20, 20, 20, 0.05), 0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)`
- `0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)`

## Shapes

- Buttons: fully rounded.
- Cards: 24px radius.
- Text fields: fully rounded.
- Radii on the page: 6px, 10px, 18px, 24px and full.

## Motion

Links and buttons change state in `150ms cubic-bezier(0.4, 0, 0.2, 1)`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #171717, text #fafafa, fully rounded, 32px high, 14px weight 500.
- **Second button:** background #f5f5f5, text #171717, fully rounded, 36px high, 14px weight 500.
- **Card:** background #ffffff, 24px radius, shadow `0 0 0 1px rgba(20, 20, 20, 0.05), 0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)`, 20px padding.
- **Text field:** background #ebebeb, fully rounded, 32px high.
- **Navigation bar:** 64px high, background #ffffff, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #171717 for the main action on a screen.
- Don't add further colors: the page gets by with the ones above.
- Do keep headlines at weight 600, not bolder.
- Do tighten large headlines (-0.05em); leave running text at normal spacing.
- Do make buttons fully rounded.
- Don't copy this one: placeholder in a field (#737373 on #ebebeb) has a contrast of 3.98 : 1, below the 4.5 : 1 that WCAG AA asks for small text; #6a6a6a would pass.
