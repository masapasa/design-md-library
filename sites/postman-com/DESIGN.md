---
version: alpha
name: "Postman"
description: "Design system of postman.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#0e0704"
  surface: "#141312"
  inverse: "#ffffff"
  text: "#cdbfad"
  heading: "#fff0de"
  muted: "#8a8178"
  border: "#261d17"
  primary: "#e0531f"
  on-primary: "#ffffff"
  link: "#ff8a5c"
  accent-1: "#ffa90a"
typography:
  display:
    fontFamily: GT Standard
    fontSize: 63.4px
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: -0.02em
  h2:
    fontFamily: GT Standard
    fontSize: 36px
    fontWeight: 500
    lineHeight: 1.22
    letterSpacing: -0.02em
  h3:
    fontFamily: GT Standard
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.01em
  body:
    fontFamily: Inter
    fontSize: 19px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: -0.008em
  small:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: -0.01em
  nav:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.5
  button:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.75
    letterSpacing: -0.011em
  code:
    fontFamily: IBM Plex Mono
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.55
  phone:
    display:
      fontFamily: GT Standard
      fontSize: 58px
      fontWeight: 500
      lineHeight: 1.02
    h2:
      fontFamily: GT Standard
      fontSize: 26px
      fontWeight: 500
      lineHeight: 1.22
    body:
      fontFamily: Inter
      fontSize: 17px
      fontWeight: 400
      lineHeight: 1.6
rounded:
  sm: 5px
  md: 6px
  lg: 12px
  full: 9999px
spacing:
  xs: 4px
  sm: 5px
  md: 8px
  lg: 10px
  xl: 15px
  2xl: 20px
  3xl: 96px
  gutter: 24px
  container: 922px
motion:
  state-change:
    duration: 150ms
    timingFunction: ease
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
  link:
    textColor: "{colors.link}"
  navigation:
    backgroundColor: "{colors.background}"
    height: 54px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    height: 33px
    padding: 4px 12px
  button-primary-hover:
    backgroundColor: "#ff6c37"
  button-secondary:
    backgroundColor: "{colors.background}"
    textColor: "{colors.heading}"
    rounded: "{rounded.full}"
    height: 50px
    padding: 6px 8px
  card:
    backgroundColor: "#100805"
    rounded: "{rounded.lg}"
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
---

# Postman

## Overview

Postman has a dark interface: warm light gray (#cdbfad) text on warm near-black (#0e0704), with vivid red-orange (#e0531f) for actions. Headlines are set in GT Standard, running text in Inter.

Measured with StyleGrab on https://www.postman.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#0e0704):** warm near-black, the page itself, about 82 % of the page.
- **Surface (#141312):** near-black, panels and cards that sit on the page, about 9 % of the page.
- **Inverse (#ffffff):** white, sections that switch to the opposite tone, about 10 % of the page. The site calls it `--color-white`.
- **Text (#cdbfad):** warm light gray, headlines and running text.
- **Heading (#fff0de):** warm very light gray, headlines.
- **Muted (#8a8178):** warm gray, secondary text, captions and labels.
- **Border (#261d17):** warm near-black, hairlines between areas.
- **Primary (#e0531f):** vivid red-orange, the main button and other actions; text on it is #ffffff. The site calls it `--orange-65`.
- **Link (#ff8a5c):** red-orange, links in running text. The site calls it `--demo-term-accent`.
- **Accent 1 (#ffa90a):** amber, an accent for highlights and illustrations.

Largest gradient on the page: `repeating-radial-gradient(100% 66%, rgba(0, 0, 0, 0) 0px, rgba(0, 0, 0, 0) 28px, rgba(255, 224, 196, 0.2) 28px, rgba(255, 224, 196, 0.2) 30px)`.

## Typography

- **Inter** for body text and navigation, weights 400 and 600. It is free on Google Fonts.
- **IBM Plex Mono** for code, weights 400 and 500. It is free on Google Fonts.
- **GT Standard** for headings, weight 500. It is sold by Grilli Type. Without a license use Inter, which is free on Google Fonts and looks similar.
- **System UI** for small parts of the page, weights 400 and 600. The visitor's own system font.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | GT Standard | 63.4px | 500 | 1.02 | -0.02em | 58px |
| Section headline | GT Standard | 36px | 500 | 1.22 | -0.02em | 26px |
| Card headline | GT Standard | 20px | 500 | 1.2 | -0.01em | same |
| Running text | Inter | 19px | 400 | 1.6 | -0.008em | 17px |
| Small text | Inter | 16px | 400 | 1.5 | -0.01em | same |
| Navigation | Inter | 14px | 600 | 1.5 | 0 | same |
| Buttons | Inter | 14px | 600 | 1.75 | -0.011em | same |
| Code | IBM Plex Mono | 13px | 400 | 1.55 | 0 | same |

## Layout

- Content is at most 922px wide and centered.
- Side margin 24px.
- Sections have 96px of space above and below.
- Most used distances: 4px, 5px, 6px, 8px, 10px, 12px, 15px, 16px, 20px, 22px and 24px.
- The layout changes at 640px, 767px, 768px, 1024px, 1120px and 1140px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 0 22px rgba(255, 180, 115, 0.22), inset 0 0 22px rgba(255, 180, 115, 0.14)`
- `0 16px 40px rgba(14, 7, 4, 0.5), inset 0 1px 0 rgba(255, 224, 196, 0.06)`
- `inset 1px 0 0 #0e0704`

## Shapes

- Buttons: 5px radius.
- Cards: 12px radius.
- Radii on the page: 5px, 6px, 12px and full.

## Motion

Links and buttons change state in `150ms ease`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #e0531f, text #ffffff, 5px radius, 33px high, 14px weight 600; on hover background #ff6c37.
- **Second button:** background #0e0704, text #fff0de, fully rounded, 50px high, border 1px solid #2a2018, 16px weight 600; the page shows it on #ffffff.
- **Card:** background #100805, 12px radius, border 1px solid #312620, 24px padding.
- **Navigation bar:** 54px high, background #0e0704, stays at the top while scrolling, bottom line 1px solid #2a2018.

## Do's and Don'ts

- Do keep #e0531f for the main action on a screen.
- Do use the accents (#ffa90a) in small areas only.
- Do keep headlines at weight 500, not bolder.
- Do tighten large headlines (-0.02em); leave running text at normal spacing.
- Do round buttons by 5px, not more.
- Don't copy this one: main button (#ffffff on #e0531f) has a contrast of 3.87 : 1, below the 4.5 : 1 that WCAG AA asks for small text; with #d24508 as the background it would pass.
