---
version: alpha
name: "Lovable"
description: "Design system of lovable.dev, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#fcfbf8"
  surface: "#f7f4ed"
  inverse: "#151412"
  text: "#1b1b1b"
  muted: "#636363"
  border: "#d7d6d2"
  primary: "#1f1f1e"
  on-primary: "#fafafa"
  accent-1: "#ff0178"
  accent-2: "#ff6d1b"
typography:
  display:
    fontFamily: Camera Plain
    fontSize: 52px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: -0.04em
  h2:
    fontFamily: Camera Plain
    fontSize: 36px
    fontWeight: 600
    lineHeight: 1.16
    letterSpacing: -0.03em
  h3:
    fontFamily: Camera Plain
    fontSize: 18px
    fontWeight: 480
    lineHeight: 1.2
  body:
    fontFamily: Camera Plain
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: Camera Plain
    fontSize: 11px
    fontWeight: 400
    lineHeight: 1.73
  nav:
    fontFamily: Camera Plain
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  button:
    fontFamily: Camera Plain
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.25
  phone:
    display:
      fontFamily: Camera Plain
      fontSize: 36px
      fontWeight: 600
      lineHeight: 1
    h2:
      fontFamily: Camera Plain
      fontSize: 30px
      fontWeight: 600
      lineHeight: 1.16
rounded:
  sm: 10px
  md: 12.8px
  lg: 20px
  xl: 26px
  full: 9999px
spacing:
  2xs: 4px
  xs: 5px
  sm: 8px
  md: 10px
  lg: 16px
  xl: 24px
  2xl: 32px
  3xl: 120px
  gutter: 28px
  container: 1174px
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
  navigation:
    backgroundColor: "#fbfaf8"
    height: 56px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 42px
    padding: 0 20px
  button-secondary:
    backgroundColor: "#ffffff"
    textColor: "{colors.text}"
    rounded: "{rounded.full}"
    height: 42px
    padding: 0 20px
  card:
    backgroundColor: "#f7f6f1"
    rounded: "{rounded.xl}"
    padding: 28px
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
---

# Lovable

## Overview

Lovable has a light interface: near-black (#1b1b1b) text on warm off-white (#fcfbf8). Actions are near-black (#1f1f1e), so color comes from pictures and small accents. Everything is set in Camera Plain.

Measured with StyleGrab on https://lovable.dev/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#fcfbf8):** warm off-white, the page itself. The site calls it `--marketing-background`.
- **Surface (#f7f4ed):** warm very light gray, panels and cards that sit on the page, about 8 % of the page. The site calls it `--marketing-muted`.
- **Inverse (#151412):** warm near-black, sections that switch to the opposite tone, about 32 % of the page.
- **Text (#1b1b1b):** near-black, headlines and running text.
- **Muted (#636363):** dark gray, secondary text, captions and labels. The site calls it `--fg-tertiary`.
- **Border (#d7d6d2):** warm light gray, hairlines between areas.
- **Primary (#1f1f1e):** near-black, the main button and other actions; text on it is #fafafa.
- **Accent 1 (#ff0178):** vivid pink, an accent for highlights and illustrations.
- **Accent 2 (#ff6d1b):** vivid orange, an accent for highlights and illustrations.

Largest gradient on the page: `linear-gradient(in srgb, rgba(0, 0, 0, 0) 50%, oklch(0 0 0 / 0.6) 81.6%, oklch(0 0 0))`.

## Typography

- **Camera Plain** for headings, body text and navigation, weights 400, 480 and 600. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Camera Plain | 52px | 600 | 1 | -0.04em | 36px |
| Section headline | Camera Plain | 36px | 600 | 1.16 | -0.03em | 30px |
| Card headline | Camera Plain | 18px | 480 | 1.2 | 0 | same |
| Running text | Camera Plain | 16px | 400 | 1.5 | 0 | same |
| Small text | Camera Plain | 11px | 400 | 1.73 | 0 | same |
| Navigation | Camera Plain | 14px | 400 | 1.5 | 0 | same |
| Buttons | Camera Plain | 16px | 400 | 1.25 | 0 | same |

## Layout

- Content is at most 1174px wide and centered.
- Side margin 28px on large screens, 20px on phones.
- Sections have 120px of space above and below.
- Most used distances: 2px, 4px, 5px, 6px, 8px, 10px, 12px, 16px, 24px, 28px and 32px.
- The layout changes at 600px, 640px, 768px, 1024px, 1280px and 1536px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 0 0 0.5px rgba(119, 119, 111, 0.28), 0 1px 1px rgba(0, 0, 0, 0.04), inset 0 0 0 0.5px #ffffff`
- `0 25px 50px -12px rgba(0, 0, 0, 0.25)`
- `0 1.21529px 1.82349px -0.608194px rgba(0, 0, 0, 0.03), 0 2.43059px 3.64588px -1.21529px rgba(0, 0, 0, 0.02), inset 0 0.304097px 0 rgba(0, 0, 0, 0.04), inset 0 -0.304097px 0 rgba(0, 0, 0, 0.08), inset 0 0 0 0.304097px rgba(0, 0, 0, 0.08), inset 0 0.608194px 0 #ffffff, inset 0 -0.608194px 0 rgba(255, 255, 255, 0.8)`

## Shapes

- Buttons: fully rounded.
- Cards: 26px radius.
- Radii on the page: 10px, 12.8px, 20px, 26px and full.

## Motion

Links and buttons change state in `150ms cubic-bezier(0.4, 0, 0.2, 1)`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #1f1f1e, text #fafafa, fully rounded, 42px high, border 1px solid #000000, 16px weight 400.
- **Second button:** background #ffffff, text #1b1b1b, fully rounded, 42px high, 16px weight 400; the page shows it on a picture; on the page's own background (#fcfbf8) it would not show, so turn it around there (background #1b1b1b, text #fcfbf8).
- **Card:** background #f7f6f1, 26px radius, 28px padding.
- **Navigation bar:** 56px high, background #fbfaf8, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #1f1f1e for the main action on a screen.
- Do use the accents (#ff0178 and #ff6d1b) in small areas only.
- Do keep headlines at weight 600, not bolder.
- Do tighten large headlines (-0.04em); leave running text at normal spacing.
- Do make buttons fully rounded.
