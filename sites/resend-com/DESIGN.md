---
version: alpha
name: "Resend"
description: "Design system of resend.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#000000"
  text: "#ebeced"
  muted: "#a1a4a5"
  border: "#292d30"
  primary: "#ebeced"
  on-primary: "#000000"
  accent-1: "#9281f7"
  accent-2: "#3bd88c"
typography:
  display:
    fontFamily: Domaine
    fontSize: 96px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: -0.01em
  h2:
    fontFamily: ABC Favorit
    fontSize: 56px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: -0.05em
  h3:
    fontFamily: ABC Favorit
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1
  body:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.6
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
    fontFamily: Commit Mono
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.33
  phone:
    display:
      fontFamily: Domaine
      fontSize: 64px
      fontWeight: 400
      lineHeight: 1
    h2:
      fontFamily: ABC Favorit
      fontSize: 48px
      fontWeight: 400
      lineHeight: 1.2
    body:
      fontFamily: Inter
      fontSize: 16px
      fontWeight: 400
      lineHeight: 1.5
rounded:
  xs: 6px
  sm: 8px
  md: 10px
  lg: 16px
  xl: 24px
  full: 9999px
spacing:
  2xs: 4px
  xs: 6px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 20px
  2xl: 32px
  3xl: 48px
motion:
  state-change:
    duration: 200ms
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
    height: 58px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.background}"
    textColor: "#ffffff"
    typography: "{typography.button}"
    rounded: "{rounded.lg}"
    height: 48px
    padding: 0 20px
  button-secondary:
    textColor: "#f0f0f0"
    rounded: "{rounded.full}"
    height: 32px
    padding: 5px 12px
  card:
    backgroundColor: "{colors.background}"
    rounded: "{rounded.xl}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
  highlight-1:
    backgroundColor: "{colors.accent-1}"
  highlight-2:
    backgroundColor: "{colors.accent-2}"
---

# Resend

## Overview

Resend has a dark interface: very light gray (#ebeced) text on black (#000000). It uses no separate action color: buttons and links stay in the text color. Headlines are set in Domaine, running text in Inter.

Measured with StyleGrab on https://resend.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#000000):** black, the page itself, about 97 % of the page. The site calls it `--bg-base`.
- **Text (#ebeced):** very light gray, headlines and running text.
- **Muted (#a1a4a5):** warm gray, secondary text, captions and labels. The site calls it `--gray-11`.
- **Border (#292d30):** cool near-black, hairlines between areas.
- **Primary (#ebeced):** very light gray, the strongest color on the page, for actions; text on it is #000000.
- **Accent 1 (#9281f7):** violet, an accent for highlights and illustrations.
- **Accent 2 (#3bd88c):** green, an accent for highlights and illustrations.

Largest gradient on the page: `linear-gradient(rgba(0, 0, 0, 0) 0%, rgb(0, 0, 0) 50%, rgb(0, 0, 0) 100%)`.

## Typography

- **Inter** for body text and navigation, weights 400, 500 and 600. It is free on Google Fonts.
- **Commit Mono** for code, weight 400. It is free at commitmono.com.
- **ABC Favorit** for headings, weights 400 and 500. It is sold by Dinamo.
- **Helvetica** for small parts of the page, weights 400, 600 and 700. It is sold by Monotype. Without a license use Inter, which is free on Google Fonts and looks similar.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Domaine | 96px | 400 | 1 | -0.01em | 64px |
| Section headline | ABC Favorit | 56px | 400 | 1.2 | -0.05em | 48px |
| Card headline | ABC Favorit | 20px | 400 | 1 | 0 | same |
| Running text | Inter | 18px | 400 | 1.5 | 0 | 16px |
| Small text | Inter | 14px | 400 | 1.6 | 0 | same |
| Navigation | Inter | 14px | 500 | 1.43 | 0 | same |
| Buttons | Inter | 16px | 600 | 1.5 | 0 | same |
| Code | Commit Mono | 12px | 400 | 1.33 | 0 | same |

## Layout

- Distances follow a 4px grid.
- Most used distances: 2px, 4px, 6px, 8px, 12px, 14px, 16px, 20px, 24px, 32px and 48px.
- The layout changes at 640px, 768px, 1024px, 1280px, 1536px and 1920px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)`

## Shapes

- Buttons: 16px radius.
- Cards: 24px radius.
- Radii on the page: 6px, 8px, 10px, 16px, 24px and full.

## Motion

Links and buttons change state in `200ms cubic-bezier(0.4, 0, 0.2, 1)`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background `linear-gradient(104deg, rgba(253, 253, 253, 0.05) 5%, rgba(240, 240, 228, 0.1) 100%), #000000`, text #ffffff, 16px radius, 48px high, border 2px solid #0d0d0d, 16px weight 600; the page shows it on a picture.
- **Second button:** no background, text #f0f0f0, fully rounded, 32px high, border 1px solid #292d30, 14px weight 400.
- **Card:** background #000000, 24px radius, border 1px solid #292d30.
- **Navigation bar:** 58px high, background #000000, stays at the top while scrolling.

## Do's and Don'ts

- Do keep buttons and links in #ebeced; the page has no separate action color.
- Do use the accents (#9281f7 and #3bd88c) in small areas only.
- Don't set headlines in bold: the main headline has weight 400.
- Do round buttons by 16px, not more.
