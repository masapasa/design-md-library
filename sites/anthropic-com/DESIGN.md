---
version: alpha
name: "Anthropic"
description: "Design system of anthropic.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#faf9f5"
  surface: "#f5f4ed"
  inverse: "#141413"
  text: "#30302e"
  heading: "#141413"
  muted: "#5e5d59"
  border: "#dedcd1"
  primary: "#30302e"
  on-primary: "#faf9f5"
typography:
  display:
    fontFamily: Anthropic Sans
    fontSize: 40.6px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: -0.01em
  h2:
    fontFamily: Anthropic Sans
    fontSize: 21.4px
    fontWeight: 700
    lineHeight: 1.25
  body:
    fontFamily: Anthropic Sans
    fontSize: 14.7px
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: Anthropic Sans
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.54
    letterSpacing: 0.01em
  button:
    fontFamily: Anthropic Sans
    fontSize: 16.7px
    fontWeight: 400
    lineHeight: 1.53
  phone:
    display:
      fontFamily: Anthropic Sans
      fontSize: 25px
      fontWeight: 600
      lineHeight: 1.25
    h2:
      fontFamily: Anthropic Sans
      fontSize: 20px
      fontWeight: 700
      lineHeight: 1.25
    body:
      fontFamily: Anthropic Sans
      fontSize: 14px
      fontWeight: 400
      lineHeight: 1.5
rounded:
  sm: 4px
  md: 8px
  lg: 10px
  xl: 16px
  full: 9999px
spacing:
  2xs: 4px
  xs: 5px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  2xl: 32px
  3xl: 48px
  gutter: 80px
motion:
  state-change:
    duration: 200ms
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
  navigation:
    backgroundColor: "{colors.surface}"
    height: 84px
  button-primary:
    backgroundColor: "#e8e6dc"
    textColor: "{colors.text}"
    typography: "{typography.button}"
    rounded: "{rounded.lg}"
    height: 36px
    padding: 12px 24px
  button-primary-hover:
    backgroundColor: "{colors.border}"
    textColor: "{colors.heading}"
  button-secondary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.lg}"
    height: 36px
    padding: 12px 24px
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.xl}"
    padding: 32px
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.heading}"
    rounded: "{rounded.md}"
    height: 30px
    padding: 0 36px
  panel:
    backgroundColor: "{colors.surface}"
  inverse-section:
    backgroundColor: "{colors.inverse}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
---

# Anthropic

## Overview

Anthropic has a light interface: warm near-black (#30302e) text on warm off-white (#faf9f5). It uses no separate action color: buttons and links stay in the text color. Everything is set in Anthropic Sans.

Measured with StyleGrab on https://www.anthropic.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#faf9f5):** warm off-white, the page itself, about 31 % of the page. The site calls it `--theme-background-primary`.
- **Surface (#f5f4ed):** warm very light gray, panels and cards that sit on the page, about 15 % of the page. The site calls it `--theme-background-secondary`.
- **Inverse (#141413):** near-black, sections that switch to the opposite tone, about 53 % of the page. The site calls it `--theme-foreground-body`.
- **Text (#30302e):** warm near-black, headlines and running text. The site calls it `--theme-foreground-secondary`.
- **Heading (#141413):** near-black, headlines. The site calls it `--color-gray-950`.
- **Muted (#5e5d59):** warm dark gray, secondary text, captions and labels. The site calls it `--theme-foreground-tertiary`.
- **Border (#dedcd1):** warm light gray, hairlines between areas. The site calls it `--theme-border-secondary`.
- **Primary (#30302e):** warm near-black, the strongest color on the page, for actions; text on it is #faf9f5. The site calls it `--theme-foreground-secondary`.

## Typography

- **Anthropic Sans** for headings and body text, weights 400, 600 and 700. Check its license before you use it.
- **Anthropic Serif** for small parts of the page, weights 400 and 500. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Anthropic Sans | 40.6px | 600 | 1.25 | -0.01em | 25px |
| Section headline | Anthropic Sans | 21.4px | 700 | 1.25 | 0 | 20px |
| Running text | Anthropic Sans | 14.7px | 400 | 1.5 | 0 | 14px |
| Small text | Anthropic Sans | 13px | 400 | 1.54 | 0.01em | same |
| Buttons | Anthropic Sans | 16.7px | 400 | 1.53 | 0 | same |

## Layout

- Side margin 80px on large screens, 32px on phones.
- Sections have 48px of space above and below.
- Distances follow a 8px grid.
- Most used distances: 2px, 4px, 5px, 8px, 12px, 16px, 24px, 32px, 48px and 80px.
- The layout changes at 640px, 768px, 992px, 1280px, 1440px and 1512px.

## Elevation & Depth

The design is flat: no drop shadows. Areas are separated by hairlines in #dedcd1.

## Shapes

- Buttons: 10px radius.
- Cards: 16px radius.
- Text fields: 8px radius.
- Radii on the page: 4px, 8px, 10px, 16px and full.

## Motion

Links and buttons change state in `200ms ease`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #e8e6dc, text #30302e, 10px radius, 36px high, border 1px solid #dedcd1, 16.7px weight 400; on hover background #dedcd1, text #141413 and a different shadow.
- **Second button:** background #30302e, text #faf9f5, 10px radius, 36px high, border 1px solid #30302e, 16.7px weight 400; the page shows it on #141413.
- **Card:** background #f5f4ed, 16px radius, 32px padding.
- **Text field:** background #f5f4ed, 8px radius, 30px high, border 1px solid #e8e6dc; in focus 2px solid #154c92.
- **Navigation bar:** 84px high, background #f5f4ed, stays at the top while scrolling.

## Do's and Don'ts

- Do keep buttons and links in #30302e; the page has no separate action color.
- Don't add further colors: the page gets by with the ones above.
- Do keep headlines at weight 600, not bolder.
- Don't add drop shadows.
- Do round buttons by 10px, not more.
- Don't copy this one: placeholder in a field (#87867f on #f5f4ed) has a contrast of 3.31 : 1, below the 4.5 : 1 that WCAG AA asks for small text; #717069 would pass.
