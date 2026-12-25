---
version: alpha
name: "Tailwind CSS"
description: "Design system of tailwindcss.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#f2f2f3"
  inverse: "#1d202a"
  text: "#030712"
  muted: "#4a5565"
  border: "#e5e6e7"
  primary: "#000000"
  on-primary: "#ffffff"
  link: "#00598a"
  accent-1: "#74d4ff"
  accent-2: "#96f7e4"
  accent-3: "#fb64b6"
  accent-4: "#00a6f4"
  accent-5: "#e60076"
  dark:
    background: "#030712"
    surface: "#1d202a"
    text: "#ffffff"
    muted: "#99a1af"
    border: "#1d202a"
    primary: "#364153"
    on-primary: "#ffffff"
    link: "#74d4ff"
typography:
  display:
    fontFamily: Inter
    fontSize: 96px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: -0.05em
  h2:
    fontFamily: Inter
    fontSize: 40px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: -0.05em
  h3:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.5
  body:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 2
  small:
    fontFamily: IBM Plex Mono
    fontSize: 12px
    fontWeight: 400
    lineHeight: 2
  button:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.71
  code:
    fontFamily: IBM Plex Mono
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.85
  phone:
    display:
      fontFamily: Inter
      fontSize: 36px
      fontWeight: 400
      lineHeight: 1
    h2:
      fontFamily: Inter
      fontSize: 20px
      fontWeight: 500
      lineHeight: 1
rounded:
  sm: 4px
  md: 8px
  lg: 12px
  xl: 16px
  full: 9999px
spacing:
  2xs: 4px
  xs: 8px
  sm: 10px
  md: 16px
  lg: 20px
  xl: 32px
  2xl: 40px
  3xl: 64px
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
  caption:
    textColor: "{colors.muted}"
    typography: "{typography.small}"
  link:
    textColor: "{colors.link}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 40px
    padding: 8px 16px
  button-secondary:
    backgroundColor: "#f6339a"
    textColor: "{colors.background}"
    rounded: "{rounded.md}"
    height: 40px
    padding: 8px 12px
  card:
    backgroundColor: "{colors.text}"
    rounded: "{rounded.lg}"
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
  link-dark:
    textColor: "{colors.dark.link}"
---

# Tailwind CSS

## Overview

Tailwind CSS has a light interface: cool near-black (#030712) text on white (#ffffff). Actions are black (#000000), so color comes from pictures and small accents. Everything is set in Inter. There is a dark theme too, which follows the visitor's system setting.

Measured with StyleGrab on https://tailwindcss.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 80 % of the page. The site calls it `--color-white`.
- **Surface (#f2f2f3):** very light gray, panels and cards that sit on the page, about 3 % of the page.
- **Inverse (#1d202a):** cool near-black, sections that switch to the opposite tone, about 14 % of the page.
- **Text (#030712):** cool near-black, headlines and running text. The site calls it `--color-gray-950`.
- **Muted (#4a5565):** cool dark gray, secondary text, captions and labels. The site calls it `--color-gray-600`.
- **Border (#e5e6e7):** very light gray, hairlines between areas.
- **Primary (#000000):** black, the main button and other actions; text on it is #ffffff. The site calls it `--color-black`.
- **Link (#00598a):** blue, links in running text. The site calls it `--color-sky-800`.
- **Accent 1 (#74d4ff):** cyan, an accent for highlights and illustrations. The site calls it `--color-sky-300`.
- **Accent 2 (#96f7e4):** pale teal, an accent for highlights and illustrations. The site calls it `--color-teal-200`.
- **Accent 3 (#fb64b6):** vivid pink, an accent for highlights and illustrations. The site calls it `--color-pink-400`.
- **Accent 4 (#00a6f4):** blue, an accent for highlights and illustrations. The site calls it `--color-sky-500`.
- **Accent 5 (#e60076):** vivid pink, an accent for highlights and illustrations. The site calls it `--color-pink-600`.

### Dark theme

- **Background (#030712):** cool near-black.
- **Surface (#1d202a):** cool near-black.
- **Text (#ffffff):** white.
- **Muted (#99a1af):** cool gray.
- **Border (#1d202a):** cool near-black.
- **Primary (#364153):** cool dark gray.
- **Link (#74d4ff):** cyan.

Largest gradient on the page: `radial-gradient(oklab(0.129999 -0.00404751 -0.027702 / 0.05) 1px, rgba(0, 0, 0, 0) 0px)`.

## Typography

- **Inter** for headings and body text, weights 400, 500 and 600. It is free on Google Fonts.
- **IBM Plex Mono** for code, weights 400, 500 and 600. It is free on Google Fonts.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Inter | 96px | 400 | 1 | -0.05em | 36px |
| Section headline | Inter | 40px | 500 | 1 | -0.05em | 20px |
| Card headline | Inter | 16px | 600 | 1.5 | 0 | same |
| Running text | Inter | 14px | 400 | 2 | 0 | same |
| Small text | IBM Plex Mono | 12px | 400 | 2 | 0 | same |
| Buttons | Inter | 14px | 600 | 1.71 | 0 | same |
| Code | IBM Plex Mono | 13px | 400 | 1.85 | 0 | same |

## Layout

- Side margin 32px on large screens, 24px on phones.
- Sections have 32px of space above and below.
- Distances follow a 8px grid.
- Most used distances: 4px, 8px, 10px, 12px, 16px, 20px, 24px, 32px, 40px, 44px and 64px.
- The layout changes at 600px, 640px, 768px, 1024px, 1280px and 1536px.

## Elevation & Depth

Shadows in use, strongest first:

- `inset 0 0 0 1px rgba(255, 255, 255, 0.2), 0 0 0 1px rgba(0, 10, 20, 0.1), 0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)`

## Shapes

- Buttons: fully rounded.
- Cards: 12px radius.
- Radii on the page: 4px, 8px, 12px, 16px and full.

## Motion

Links and buttons change state in `150ms cubic-bezier(0.4, 0, 0.2, 1)`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #000000, text #ffffff, fully rounded, 40px high, 14px weight 600.
- **Second button:** background #f6339a, text #ffffff, 8px radius, 40px high, 14px weight 700.
- **Card:** background #030712, 12px radius.

## Do's and Don'ts

- Do keep #000000 for the main action on a screen.
- Do use the accents (#74d4ff, #96f7e4, #fb64b6, #00a6f4 and #e60076) in small areas only.
- Don't set headlines in bold: the main headline has weight 400.
- Do tighten large headlines (-0.05em); leave running text at normal spacing.
- Do make buttons fully rounded.
- Don't copy this one: second button (#ffffff on #f6339a) has a contrast of 3.58 : 1, below the 4.5 : 1 that WCAG AA asks for small text; with #e00e88 as the background it would pass.
