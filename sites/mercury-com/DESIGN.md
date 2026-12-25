---
version: alpha
name: "Mercury"
description: "Design system of mercury.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#fbfcfd"
  surface: "#ecedf4"
  text: "#272735"
  muted: "#535461"
  border: "#e0e1ec"
  primary: "#5266eb"
  on-primary: "#ffffff"
  link: "#272735"
typography:
  display:
    fontFamily: Arcadia Display
    fontSize: 120px
    fontWeight: 500
    lineHeight: 0.9
  h2:
    fontFamily: Arcadia Display
    fontSize: 42px
    fontWeight: 480
    lineHeight: 1.15
    letterSpacing: 0.01em
  h3:
    fontFamily: Arcadia Display
    fontSize: 32px
    fontWeight: 480
    lineHeight: 1.15
    letterSpacing: 0.015em
  body:
    fontFamily: Arcadia
    fontSize: 18px
    fontWeight: 360
    lineHeight: 1.35
  small:
    fontFamily: Arcadia
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.4
  nav:
    fontFamily: Arcadia
    fontSize: 14px
    fontWeight: 420
    lineHeight: 1
    letterSpacing: 0.005em
  button:
    fontFamily: Arcadia
    fontSize: 16px
    fontWeight: 420
    lineHeight: 1
  phone:
    display:
      fontFamily: Arcadia Display
      fontSize: 65.1px
      fontWeight: 500
      lineHeight: 0.9
    h2:
      fontFamily: Arcadia Display
      fontSize: 28px
      fontWeight: 480
      lineHeight: 1.15
    h3:
      fontFamily: Arcadia Display
      fontSize: 21px
      fontWeight: 480
      lineHeight: 1.15
    body:
      fontFamily: Arcadia
      fontSize: 14px
      fontWeight: 360
      lineHeight: 1.35
rounded:
  sm: 4px
  md: 12px
  full: 9999px
spacing:
  2xs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 20px
  xl: 32px
  2xl: 40px
  3xl: 72px
  gutter: 32px
motion:
  state-change:
    duration: 300ms
    timingFunction: cubic-bezier(0, 0, 0.2, 1)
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
  navigation:
    backgroundColor: "{colors.background}"
    height: 72px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 40px
    padding: 0 20px
  button-secondary:
    backgroundColor: "#eaedfb"
    textColor: "{colors.text}"
    rounded: "{rounded.full}"
    height: 40px
    padding: 0 20px
  card:
    backgroundColor: "#ededf3"
    rounded: "{rounded.md}"
    padding: 32px
  input:
    backgroundColor: "{colors.surface}"
    textColor: "#ededf3"
    rounded: "{rounded.full}"
    height: 48px
    padding: 0 20px
  panel:
    backgroundColor: "{colors.surface}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
---

# Mercury

## Overview

Mercury has a light interface: cool near-black (#272735) text on off-white (#fbfcfd), with vivid indigo (#5266eb) for actions. Headlines are set in Arcadia Display, running text in Arcadia.

Measured with StyleGrab on https://mercury.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#fbfcfd):** off-white, the page itself, about 96 % of the page. The site calls it `--background-default`.
- **Surface (#ecedf4):** cool very light gray, panels and cards that sit on the page, about 4 % of the page.
- **Text (#272735):** cool near-black, headlines and running text. The site calls it `--text-default`.
- **Muted (#535461):** cool dark gray, secondary text, captions and labels. The site calls it `--text-subdued`.
- **Border (#e0e1ec):** cool very light gray, hairlines between areas.
- **Primary (#5266eb):** vivid indigo, the main button and other actions; text on it is #ffffff. The site calls it `--icon-primary`.
- **Link (#272735):** cool near-black, links in running text. The site calls it `--icon-default`.

Largest gradient on the page: `linear-gradient(rgba(0, 0, 0, 0) 524.62px, rgb(23, 23, 33) 764.62px), radial-gradient(2070px at 50% 2514.62px, rgb(31, 29, 45) 2064px, rgba(0, 0, 0, 0) 2080px), radial-gradient(48% 42% at 50% 444.62px, rgb(85, 78, 123) 0%, rgba(0, 0, 0, 0) 100%), linear-gradient(rgb(24, 22, 35) 0%, rgb(24, 22, 35) 100%)`.

## Typography

- **Arcadia** for headings, body text and navigation, weights 360, 400, 420 and 480. Check its license before you use it.
- **Arcadia Display** for headings, weights 360, 480 and 500. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Arcadia Display | 120px | 500 | 0.9 | 0 | 65.1px |
| Section headline | Arcadia Display | 42px | 480 | 1.15 | 0.01em | 28px |
| Card headline | Arcadia Display | 32px | 480 | 1.15 | 0.015em | 21px |
| Running text | Arcadia | 18px | 360 | 1.35 | 0 | 14px |
| Small text | Arcadia | 16px | 400 | 1.4 | 0 | same |
| Navigation | Arcadia | 14px | 420 | 1 | 0.005em | same |
| Buttons | Arcadia | 16px | 420 | 1 | 0 | same |

## Layout

- Side margin 32px on large screens, 24px on phones.
- Sections have 72px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 2px, 4px, 8px, 12px, 16px, 20px, 24px, 32px, 40px, 72px and 128px.
- The layout changes at 640px, 768px, 1024px, 1280px, 1536px and 1952px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 0 3px rgba(0, 0, 0, 0.05), 0 8px 12px rgba(0, 0, 0, 0.05), 0 12px 20px rgba(0, 0, 0, 0.05)`
- `0 10px 16px rgba(28, 28, 35, 0.02), 0 6px 10px rgba(28, 28, 35, 0.04), 0 0 3px rgba(28, 28, 35, 0.09)`

## Shapes

- Buttons: fully rounded.
- Cards: 12px radius.
- Text fields: fully rounded.
- Radii on the page: 4px, 12px and full.

## Motion

Links and buttons change state in `300ms cubic-bezier(0, 0, 0.2, 1)`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #5266eb, text #ffffff, fully rounded, 40px high, 16px weight 420.
- **Second button:** background #eaedfb, text #272735, fully rounded, 40px high, 16px weight 420.
- **Card:** background #ededf3, 12px radius, 32px padding.
- **Text field:** background #ecedf4, fully rounded, 48px high, border 1px solid #d6d8e6.
- **Navigation bar:** 72px high, background #fbfcfd, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #5266eb for the main action on a screen.
- Don't add further colors: the page gets by with the ones above.
- Do keep headlines at weight 500, not bolder.
- Do make buttons fully rounded.
- Don't copy this one: placeholder in a field (#c3c3cc on #ecedf4) has a contrast of 1.5 : 1, below the 4.5 : 1 that WCAG AA asks for small text; #6b6b73 would pass.
