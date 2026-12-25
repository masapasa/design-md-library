---
version: alpha
name: "Prisma"
description: "Design system of prisma.io, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#fafafa"
  text: "#3a3b3c"
  heading: "#151515"
  muted: "#646567"
  border: "#f0f0f0"
  primary: "#000000"
  on-primary: "#ffffff"
  accent-1: "#4de3ec"
  accent-2: "#f7d85d"
  accent-3: "#009aaa"
  accent-4: "#006772"
  dark:
    background: "#0f0f0f"
    surface: "#1a1a1a"
    text: "#f5f5f4"
    muted: "#a5a5a6"
    border: "#1d1d1d"
    primary: "#f5f5f4"
    on-primary: "#0f0f0f"
typography:
  display:
    fontFamily: Sora
    fontSize: 62px
    fontWeight: 500
    lineHeight: 1.06
  h2:
    fontFamily: Sora
    fontSize: 48px
    fontWeight: 500
    lineHeight: 1.1
  h3:
    fontFamily: Sora
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.4
  h4:
    fontFamily: Sora
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.5
  body:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: 380
    lineHeight: 1.63
  small:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.63
  nav:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.43
  button:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.5
  code:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: 380
    lineHeight: 1.5
  phone:
    display:
      fontFamily: Sora
      fontSize: 40px
      fontWeight: 500
      lineHeight: 1.06
    h2:
      fontFamily: Sora
      fontSize: 34px
      fontWeight: 500
      lineHeight: 1.1
rounded:
  sm: 8px
  md: 10px
  lg: 14px
  xl: 18px
  full: 9999px
spacing:
  2xs: 4px
  xs: 6px
  sm: 8px
  md: 10px
  lg: 14px
  xl: 20px
  2xl: 32px
  3xl: 128px
  gutter: 32px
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
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 48px
    padding: 12px 24px
  button-secondary:
    backgroundColor: "{colors.heading}"
    textColor: "#f9faf5"
    rounded: "{rounded.full}"
    height: 36px
    padding: 8px 16px
  card:
    backgroundColor: "{colors.background}"
    rounded: "{rounded.xl}"
    padding: 24px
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

# Prisma

## Overview

Prisma has a light interface: near-black (#3a3b3c) text on white (#ffffff). Actions are black (#000000), so color comes from pictures and small accents. Headlines are set in Sora, running text in Inter. There is a dark theme too, which follows the visitor's system setting.

Measured with StyleGrab on https://www.prisma.io/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 91 % of the page. The site calls it `--background`.
- **Surface (#fafafa):** off-white, panels and cards that sit on the page, about 4 % of the page. The site calls it `--sidebar`.
- **Text (#3a3b3c):** near-black, headlines and running text. The site calls it `--foreground`.
- **Heading (#151515):** near-black, headlines. The site calls it `--primary`.
- **Muted (#646567):** dark gray, secondary text, captions and labels. The site calls it `--muted-foreground`.
- **Border (#f0f0f0):** very light gray, hairlines between areas.
- **Primary (#000000):** black, the main button and other actions; text on it is #ffffff. The site calls it `--contrast`.
- **Accent 1 (#4de3ec):** cyan, an accent for highlights and illustrations.
- **Accent 2 (#f7d85d):** yellow, an accent for highlights and illustrations.
- **Accent 3 (#009aaa):** cyan, an accent for highlights and illustrations. The site calls it `--color-prism-cyan-600`.
- **Accent 4 (#006772):** cyan, an accent for highlights and illustrations. The site calls it `--color-prism-cyan-800`.

### Dark theme

- **Background (#0f0f0f):** near-black.
- **Surface (#1a1a1a):** near-black.
- **Text (#f5f5f4):** very light gray.
- **Muted (#a5a5a6):** gray.
- **Border (#1d1d1d):** near-black.
- **Primary (#f5f5f4):** very light gray.

Largest gradient on the page: `radial-gradient(72% 58% at 14% 100%, color(srgb 0.00392157 0.843137 0.894118 / 0.3), rgba(0, 0, 0, 0) 72%), radial-gradient(64% 52% at 50% 100%, color(srgb 0.952941 0.764706 0.0235294 / 0.24), rgba(0, 0, 0, 0) 70%), radial-gradient(68% 54% at 88% 100%, color(srgb 1 0.462745 0.509804 / 0.26), rgba(0, 0, 0, 0) 72%)`.

## Typography

- **Inter** for body text, code and navigation, weights 380, 500 and 600. It is free on Google Fonts.
- **Sora** for headings, weights 380 and 500. It is free on Google Fonts.
- **Geist Mono** for small parts of the page, weight 380. It is free on Google Fonts.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Sora | 62px | 500 | 1.06 | 0 | 40px |
| Section headline | Sora | 48px | 500 | 1.1 | 0 | 34px |
| Card headline | Sora | 20px | 500 | 1.4 | 0 | same |
| Small headline | Sora | 16px | 500 | 1.5 | 0 | same |
| Running text | Inter | 15px | 380 | 1.63 | 0 | same |
| Small text | Inter | 14px | 500 | 1.63 | 0 | same |
| Navigation | Inter | 14px | 500 | 1.43 | 0 | same |
| Buttons | Inter | 16px | 600 | 1.5 | 0 | same |
| Code | Inter | 13px | 380 | 1.5 | 0 | same |

## Layout

- Side margin 32px on large screens, 16px on phones.
- Sections have 128px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 2px, 4px, 6px, 8px, 10px, 12px, 14px, 16px, 20px, 24px and 32px.
- The layout changes at 384px, 640px, 768px, 896px, 1024px and 1280px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 8px 24px -12px rgba(21, 21, 21, 0.16)`
- `0 1px 2px rgba(21, 21, 21, 0.04), 0 12px 24px -12px rgba(21, 21, 21, 0.12)`
- `0 1px 2px rgba(21, 21, 21, 0.04), 0 8px 16px -4px rgba(21, 21, 21, 0.06), 0 32px 64px -16px rgba(21, 21, 21, 0.14)`

## Shapes

- Buttons: fully rounded.
- Cards: 18px radius.
- Radii on the page: 8px, 10px, 14px, 18px and full.

## Motion

Links and buttons change state in `150ms cubic-bezier(0.4, 0, 0.2, 1)`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #000000, text #ffffff, fully rounded, 48px high, 16px weight 600; the page shows it on a picture.
- **Second button:** background #151515, text #f9faf5, fully rounded, 36px high, 14px weight 600.
- **Card:** background #ffffff, 18px radius, border 1px solid #f0f0f0, 24px padding.

## Do's and Don'ts

- Do keep #000000 for the main action on a screen.
- Do use the accents (#4de3ec, #f7d85d, #009aaa and #006772) in small areas only.
- Do keep headlines at weight 500, not bolder.
- Do make buttons fully rounded.
