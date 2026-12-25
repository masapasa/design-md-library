---
version: alpha
name: "Penpot"
description: "Design system of penpot.app, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#f5f8fb"
  inverse: "#151035"
  text: "#151035"
  muted: "#6b7280"
  border: "#d1d5db"
  primary: "#14ceca"
  on-primary: "#151035"
  link: "#151035"
typography:
  display:
    fontFamily: Work Sans
    fontSize: 72px
    fontWeight: 400
    lineHeight: 1.2
  h2:
    fontFamily: Work Sans
    fontSize: 65px
    fontWeight: 400
    lineHeight: 1.2
  h3:
    fontFamily: Work Sans
    fontSize: 48px
    fontWeight: 400
    lineHeight: 1.2
  body:
    fontFamily: Work Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: Work Sans
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.5
  nav:
    fontFamily: Work Sans
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.5
  button:
    fontFamily: Work Sans
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.5
  phone:
    display:
      fontFamily: Work Sans
      fontSize: 48px
      fontWeight: 400
      lineHeight: 1.2
    h2:
      fontFamily: Work Sans
      fontSize: 32px
      fontWeight: 400
      lineHeight: 1.2
rounded:
  sm: 8px
  md: 10px
  full: 9999px
spacing:
  2xs: 4px
  xs: 8px
  sm: 10px
  md: 16px
  lg: 20px
  xl: 32px
  2xl: 48px
  3xl: 64px
  gutter: 48px
motion:
  state-change:
    duration: 1000ms
    timingFunction: ease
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
    backgroundColor: "#fafafa"
    height: 80px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    height: 48px
    padding: 12px 20px
  button-primary-hover:
    backgroundColor: "{colors.inverse}"
    textColor: "#cfd2d5"
  button-secondary:
    textColor: "{colors.text}"
    rounded: "{rounded.sm}"
    height: 50px
    padding: 12px 20px
  inverse-section:
    backgroundColor: "{colors.inverse}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
---

# Penpot

## Overview

Penpot has a light interface: deep indigo (#151035) text on cool off-white (#f5f8fb), with teal (#14ceca) for actions. Everything is set in Work Sans.

Measured with StyleGrab on https://penpot.app/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#f5f8fb):** cool off-white, the page itself, about 73 % of the page.
- **Inverse (#151035):** deep indigo, sections that switch to the opposite tone, about 20 % of the page. The site calls it `--antd-colorTextBase`.
- **Text (#151035):** deep indigo, headlines and running text. The site calls it `--antd-colorTextBase`.
- **Muted (#6b7280):** cool gray, secondary text, captions and labels.
- **Border (#d1d5db):** cool light gray, hairlines between areas.
- **Primary (#14ceca):** teal, the main button and other actions; text on it is #151035.
- **Link (#151035):** deep indigo, links in running text. The site calls it `--antd-colorTextBase`.

Largest gradient on the page: `radial-gradient(40% 40% at 47% 2%, rgba(42, 211, 207, 0.15), rgba(245, 248, 251, 0))`.

## Typography

- **Work Sans** for headings, body text and navigation, weights 400, 500, 600 and 700. It is free on Google Fonts.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Work Sans | 72px | 400 | 1.2 | 0 | 48px |
| Section headline | Work Sans | 65px | 400 | 1.2 | 0 | 32px |
| Card headline | Work Sans | 48px | 400 | 1.2 | 0 | same |
| Running text | Work Sans | 16px | 400 | 1.5 | 0 | same |
| Small text | Work Sans | 12px | 500 | 1.5 | 0 | same |
| Navigation | Work Sans | 16px | 500 | 1.5 | 0 | same |
| Buttons | Work Sans | 16px | 500 | 1.5 | 0 | same |

## Layout

- Side margin 48px on large screens, 12px on phones.
- Sections have 64px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 4px, 8px, 10px, 12px, 16px, 20px, 24px, 32px, 48px and 64px.

## Elevation & Depth

The design is flat: no drop shadows. Areas are separated by hairlines in #d1d5db.

## Shapes

- Buttons: 8px radius.
- Radii on the page: 8px, 10px and full.

## Motion

Links and buttons change state in `1000ms ease`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #14ceca, text #151035, 8px radius, 48px high, 16px weight 500; on hover background #151035 and text #cfd2d5.
- **Second button:** no background, text #151035, 8px radius, 50px high, border 1px solid #151035, 16px weight 500.
- **Navigation bar:** 80px high, background #fafafa, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #14ceca for the main action on a screen.
- Don't add further colors: the page gets by with the ones above.
- Don't set headlines in bold: the main headline has weight 400.
- Don't add drop shadows.
- Do round buttons by 8px, not more.
