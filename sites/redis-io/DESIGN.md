---
version: alpha
name: "Redis"
description: "Design system of redis.io, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#091a23"
  surface: "#0d212c"
  text: "#ffffff"
  muted: "#b9c2c6"
  border: "#163341"
  primary: "#ff4438"
  on-primary: "#111111"
  accent-1: "#dcff1e"
typography:
  display:
    fontFamily: Primary
    fontSize: 100px
    fontWeight: 700
    lineHeight: 0.9
    letterSpacing: -0.01em
  h2:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: 500
    lineHeight: 1.2
  h3:
    fontFamily: Space Grotesk
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.5
  body:
    fontFamily: Space Grotesk
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: Space Grotesk
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  nav:
    fontFamily: Space Grotesk
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  button:
    fontFamily: Space Grotesk
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  code:
    fontFamily: Space Mono
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.5
  phone:
    display:
      fontFamily: Primary
      fontSize: 64px
      fontWeight: 700
      lineHeight: 0.9
    h2:
      fontFamily: Space Grotesk
      fontSize: 24px
      fontWeight: 500
      lineHeight: 1.2
rounded:
  sm: 4px
  md: 5px
  lg: 10px
  full: 9999px
spacing:
  xs: 8px
  sm: 10px
  md: 15px
  lg: 20px
  xl: 28px
  2xl: 72px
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
    height: 70px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "#351d22"
    textColor: "{colors.text}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    height: 47px
    padding: 12px 40px
  button-primary-hover:
    backgroundColor: "#8a221c"
  button-secondary:
    backgroundColor: "{colors.border}"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    height: 47px
    padding: 12px 40px
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.lg}"
    padding: 32px
  input:
    backgroundColor: "{colors.surface}"
    textColor: "#d9d9d9"
    rounded: "{rounded.md}"
    height: 30px
  panel:
    backgroundColor: "{colors.surface}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
  highlight-1:
    backgroundColor: "{colors.accent-1}"
---

# Redis

## Overview

Redis has a dark interface: white (#ffffff) text on cool near-black (#091a23), with vivid red (#ff4438) for actions. Headlines are set in Primary, running text in Space Grotesk.

Measured with StyleGrab on https://redis.io/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#091a23):** cool near-black, the page itself, about 84 % of the page.
- **Surface (#0d212c):** cool near-black, panels and cards that sit on the page, about 16 % of the page.
- **Text (#ffffff):** white, headlines and running text.
- **Muted (#b9c2c6):** cool light gray, secondary text, captions and labels.
- **Border (#163341):** navy, hairlines between areas.
- **Primary (#ff4438):** vivid red, links and other actions; text on it is #111111.
- **Accent 1 (#dcff1e):** vivid yellow, an accent for highlights and illustrations.

Largest gradient on the page: `radial-gradient(rgb(255, 68, 56) 40%, rgba(0, 0, 0, 0) 60%)`.

## Typography

- **Space Grotesk** for headings, body text and navigation, weights 400 and 500. It is free on Google Fonts.
- **Space Mono** for code, weight 400. It is free on Google Fonts.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Primary | 100px | 700 | 0.9 | -0.01em | 64px |
| Section headline | Space Grotesk | 32px | 500 | 1.2 | 0 | 24px |
| Card headline | Space Grotesk | 20px | 500 | 1.5 | 0 | same |
| Running text | Space Grotesk | 16px | 400 | 1.5 | 0 | same |
| Small text | Space Grotesk | 14px | 400 | 1.5 | 0 | same |
| Navigation | Space Grotesk | 14px | 400 | 1.5 | 0 | same |
| Buttons | Space Grotesk | 14px | 400 | 1.5 | 0 | same |
| Code | Space Mono | 12px | 400 | 1.5 | 0 | same |

## Layout

- Sections have 72px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 8px, 10px, 12px, 15px, 16px, 20px, 24px, 28px, 32px, 72px and 80px.
- The layout changes at 500px, 660px, 768px, 769px, 1025px and 1260px.

## Elevation & Depth

The design is flat: no drop shadows. Areas are separated by hairlines in #163341.

## Shapes

- Buttons: 5px radius.
- Cards: 10px radius.
- Text fields: 5px radius.
- Radii on the page: 4px, 5px, 10px and full.

## Components

- **Main button:** background #351d22, text #ffffff, 5px radius, 47px high, border 1px solid #ff4438, 14px weight 400; on hover background #8a221c and border 1px solid #eb352a.
- **Second button:** background #163341, text #ffffff, 5px radius, 47px high, border 1px solid #2d4754, 14px weight 400.
- **Card:** background #0d212c, 10px radius, border 1px solid #163341, 32px padding.
- **Text field:** background #0d212c, 5px radius, 30px high; in focus 2px solid #ffffff.
- **Navigation bar:** 70px high, background #091a23, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #ff4438 for the main action on a screen.
- Do use the accents (#dcff1e) in small areas only.
- Do keep headlines heavy (weight 700).
- Don't add drop shadows.
- Do round buttons by 5px, not more.
