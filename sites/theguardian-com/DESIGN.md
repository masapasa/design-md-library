---
version: alpha
name: "The Guardian"
description: "Design system of theguardian.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#f6f6f6"
  text: "#121212"
  muted: "#707070"
  border: "#bababa"
  primary: "#ffe500"
  on-primary: "#052962"
  accent-1: "#052962"
  accent-2: "#c74600"
  accent-3: "#0077b6"
  accent-4: "#bb3b80"
typography:
  display:
    fontFamily: GH Guardian Headline
    fontSize: 28px
    fontWeight: 500
    lineHeight: 1.15
  h2:
    fontFamily: Guardian Text Sans
    fontSize: 20px
    fontWeight: 700
    lineHeight: 1.3
  h3:
    fontFamily: Guardian Text Sans
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1
  body:
    fontFamily: Guardian Text Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.3
  small:
    fontFamily: Guardian Text Sans
    fontSize: 12px
    fontWeight: 700
    lineHeight: 1.3
  button:
    fontFamily: Guardian Text Sans
    fontSize: 14px
    fontWeight: 700
    lineHeight: 1.3
rounded:
  full: 9999px
spacing:
  xs: 4px
  sm: 6px
  md: 8px
  lg: 10px
  xl: 20px
  2xl: 98px
  3xl: 176px
motion:
  state-change:
    duration: 80ms
    timingFunction: ease-out
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
  caption:
    textColor: "{colors.muted}"
    typography: "{typography.small}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 24px
    padding: 0 12px
  button-primary-hover:
    backgroundColor: "#ffd213"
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
---

# The Guardian

## Overview

The Guardian has a light interface: near-black (#121212) text on white (#ffffff), with vivid yellow (#ffe500) for actions. Headlines are set in GH Guardian Headline, running text in Guardian Text Sans.

Measured with StyleGrab on https://www.theguardian.com/us on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 77 % of the page. The site calls it `--stuck-background`.
- **Surface (#f6f6f6):** off-white, panels and cards that sit on the page, about 19 % of the page. The site calls it `--card-media-background`.
- **Text (#121212):** near-black, headlines and running text. The site calls it `--tabs--text`.
- **Muted (#707070):** dark gray, secondary text, captions and labels. The site calls it `--caption-text`.
- **Border (#bababa):** light gray, hairlines between areas. The site calls it `--card-border-top`.
- **Primary (#ffe500):** vivid yellow, the main button and other actions; text on it is #052962. The site calls it `--apps-epic-border`.
- **Accent 1 (#052962):** navy, an accent for highlights and illustrations. The site calls it `--storylines-titles`.
- **Accent 2 (#c74600):** vivid red-orange, an accent for highlights and illustrations. The site calls it `--article-section-title-opinion`.
- **Accent 3 (#0077b6):** blue, an accent for highlights and illustrations. The site calls it `--cricket-scorecard-first-team-color`.
- **Accent 4 (#bb3b80):** vivid pink, an accent for highlights and illustrations. The site calls it `--product-card-read-more`.

Largest gradient on the page: `linear-gradient(to left, rgb(255, 255, 255) 0px, rgba(255, 255, 255, 0.6) 60%, rgba(255, 255, 255, 0) 100%)`.

## Typography

- **GH Guardian Headline** for headings, weights 500 and 700. Check its license before you use it.
- **Guardian Text Sans** for body text, weights 400 and 700. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | GH Guardian Headline | 28px | 500 | 1.15 | 0 | same |
| Section headline | Guardian Text Sans | 20px | 700 | 1.3 | 0 | same |
| Card headline | Guardian Text Sans | 15px | 400 | 1 | 0 | same |
| Running text | Guardian Text Sans | 14px | 400 | 1.3 | 0 | same |
| Small text | Guardian Text Sans | 12px | 700 | 1.3 | 0 | same |
| Buttons | Guardian Text Sans | 14px | 700 | 1.3 | 0 | same |

## Layout

- Distances follow a 4px grid.
- Most used distances: 3px, 4px, 6px, 8px, 10px, 12px, 20px, 24px, 98px and 176px.
- The layout changes at 375px, 480px, 740px, 980px, 1140px and 1300px.

## Elevation & Depth

The design is flat: no drop shadows. Areas are separated by hairlines in #bababa.

## Shapes

- Buttons: fully rounded.
- Radii on the page: full.

## Motion

Links and buttons change state in `80ms ease-out`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #ffe500, text #052962, fully rounded, 24px high, 14px weight 700; the page shows it on #041f4a; on hover background #ffd213.

## Do's and Don'ts

- Do keep #ffe500 for the main action on a screen.
- Do use the accents (#052962, #c74600, #0077b6 and #bb3b80) in small areas only.
- Do keep headlines at weight 500, not bolder.
- Don't add drop shadows.
- Do make buttons fully rounded.
