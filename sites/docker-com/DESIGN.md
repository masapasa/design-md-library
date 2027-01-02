---
version: alpha
name: "Docker"
description: "Design system of docker.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#fffdfa"
  surface: "#f5f2ee"
  inverse: "#1d1d1d"
  text: "#101010"
  muted: "#3f4348"
  border: "#eceae7"
  primary: "#475bff"
  on-primary: "#ffffff"
  accent-1: "#6172ff"
  dark:
    background: "#101010"
    surface: "#1d1d1d"
    text: "#fffdfa"
    muted: "#babec4"
    border: "#666564"
    primary: "#475bff"
    on-primary: "#ffffff"
    link: "#adb6ff"
typography:
  display:
    fontFamily: GT Planar
    fontSize: 72px
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: -0.03em
  h2:
    fontFamily: GT Planar
    fontSize: 51.8px
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: -0.03em
  h3:
    fontFamily: GT Planar
    fontSize: 24px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: -0.02em
  body:
    fontFamily: GT Standard
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.7
  small:
    fontFamily: GT Standard
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  nav:
    fontFamily: GT Standard
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1
  button:
    fontFamily: GT Standard
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1
  phone:
    display:
      fontFamily: GT Planar
      fontSize: 36px
      fontWeight: 400
      lineHeight: 1.04
    h2:
      fontFamily: GT Planar
      fontSize: 32px
      fontWeight: 400
      lineHeight: 1.1
rounded:
  sm: 3px
  md: 6px
  lg: 8px
  xl: 12px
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
  gutter: 48px
motion:
  state-change:
    duration: 150ms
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
    backgroundColor: "{colors.text}"
    height: 68px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    height: 36px
    padding: 10px 12px
  button-primary-hover:
    backgroundColor: "#3649e7"
  button-secondary:
    backgroundColor: "#141414"
    textColor: "{colors.background}"
    rounded: "{rounded.sm}"
    height: 28px
    padding: 7px 8px
  card:
    backgroundColor: "{colors.accent-1}"
    rounded: "{rounded.xl}"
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

# Docker

## Overview

Docker has a light interface: near-black (#101010) text on warm off-white (#fffdfa), with vivid indigo (#475bff) for actions. Headlines are set in GT Planar, running text in GT Standard. There is a dark theme too in the style sheet, shown with a "dark" class.

Measured with StyleGrab on https://www.docker.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#fffdfa):** warm off-white, the page itself, about 20 % of the page. The site calls it `--color-bg`.
- **Surface (#f5f2ee):** warm very light gray, panels and cards that sit on the page, about 27 % of the page. The site calls it `--color-surface`.
- **Inverse (#1d1d1d):** near-black, sections that switch to the opposite tone, about 22 % of the page. The site calls it `--palette-ink`.
- **Text (#101010):** near-black, headlines and running text. The site calls it `--color-ink`.
- **Muted (#3f4348):** cool dark gray, secondary text, captions and labels. The site calls it `--copyColor`.
- **Border (#eceae7):** warm very light gray, hairlines between areas.
- **Primary (#475bff):** vivid indigo, the main button and other actions; text on it is #ffffff. The site calls it `--color-primary`.
- **Accent 1 (#6172ff):** vivid indigo, an accent for highlights and illustrations. The site calls it `--color-check`.

### Dark theme

- **Background (#101010):** near-black.
- **Surface (#1d1d1d):** near-black.
- **Text (#fffdfa):** warm off-white.
- **Muted (#babec4):** cool light gray.
- **Border (#666564):** dark gray.
- **Primary (#475bff):** vivid indigo.
- **Link (#adb6ff):** indigo.

Largest gradient on the page: `linear-gradient(160deg, rgb(173, 182, 255), rgb(71, 91, 255) 55%, rgb(35, 53, 200))`.

## Typography

- **GT Standard** for body text and navigation, weights 400, 500 and 600. It is sold by Grilli Type. Without a license use Inter, which is free on Google Fonts and looks similar.
- **GT Planar** for headings, weights 300, 400, 500 and 900. It is sold by Grilli Type.
- **GT Mono** for small parts of the page, weight 400. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | GT Planar | 72px | 400 | 1.04 | -0.03em | 36px |
| Section headline | GT Planar | 51.8px | 400 | 1.1 | -0.03em | 32px |
| Card headline | GT Planar | 24px | 400 | 1.2 | -0.02em | same |
| Running text | GT Standard | 17px | 400 | 1.7 | 0 | same |
| Small text | GT Standard | 14px | 400 | 1.5 | 0 | same |
| Navigation | GT Standard | 14px | 400 | 1 | 0 | same |
| Buttons | GT Standard | 14px | 400 | 1 | 0 | same |

## Layout

- Side margin 48px on large screens, 16px on phones.
- Sections have 96px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 4px, 6px, 8px, 10px, 12px, 16px, 20px, 24px, 32px, 40px and 48px.
- The layout changes at 425px, 426px, 550px, 980px, 1024px and 1080px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 4px 16px rgba(0, 0, 0, 0.4)`
- `0 12.9781px 32.4453px -9.73359px rgba(16, 16, 16, 0.8)`
- `0 10px 28px -18px rgba(15, 15, 15, 0.18)`

## Shapes

- Buttons: 3px radius.
- Cards: 12px radius.
- Radii on the page: 3px, 6px, 8px, 12px and full.

## Motion

Links and buttons change state in `150ms ease`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #475bff, text #ffffff, 3px radius, 36px high, border 1px solid #475bff, 14px weight 400; the page shows it on #101010; on hover background #3649e7 and border 1px solid #3649e7.
- **Second button:** background #141414, text #fffdfa, 3px radius, 28px high, border 1px solid #696866, 12px weight 400; the page shows it on #1d1d1d.
- **Card:** background #6172ff, 12px radius, 24px padding.
- **Navigation bar:** 68px high, background #101010, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #475bff for the main action on a screen.
- Do use the accents (#6172ff) in small areas only.
- Don't set headlines in bold: the main headline has weight 400.
- Do tighten large headlines (-0.03em); leave running text at normal spacing.
- Do round buttons by 3px, not more.
