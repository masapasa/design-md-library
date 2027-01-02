---
version: alpha
name: "GitLab"
description: "Design system of about.gitlab.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#fcfbfc"
  surface: "#e8e7eb"
  inverse: "#18171d"
  text: "#18171d"
  muted: "#74717a"
  border: "#d1d0d3"
  primary: "#18171d"
  on-primary: "#fcfbfc"
  accent-1: "#fc6d26"
typography:
  display:
    fontFamily: GitLab Sans
    fontSize: 96px
    fontWeight: 660
    lineHeight: 1.04
    letterSpacing: -0.03em
  h2:
    fontFamily: GitLab Sans
    fontSize: 64px
    fontWeight: 660
    lineHeight: 1.06
    letterSpacing: -0.03em
  h3:
    fontFamily: GitLab Sans
    fontSize: 24px
    fontWeight: 580
    lineHeight: 1.17
    letterSpacing: -0.02em
  h4:
    fontFamily: GitLab Sans
    fontSize: 18px
    fontWeight: 660
    lineHeight: 1.56
  body:
    fontFamily: GitLab Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.57
  small:
    fontFamily: GitLab Mono
    fontSize: 11px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0.22em
  nav:
    fontFamily: GitLab Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  button:
    fontFamily: GitLab Sans
    fontSize: 18px
    fontWeight: 580
    lineHeight: 1.22
  phone:
    display:
      fontFamily: GitLab Sans
      fontSize: 48px
      fontWeight: 660
      lineHeight: 1.04
    h2:
      fontFamily: GitLab Sans
      fontSize: 48px
      fontWeight: 660
      lineHeight: 1.06
rounded:
  none: 0px
  md: 4px
  full: 9999px
spacing:
  2xs: 8px
  xs: 10px
  sm: 16px
  md: 24px
  lg: 32px
  xl: 48px
  2xl: 64px
  3xl: 96px
  gutter: 48px
motion:
  state-change:
    duration: 180ms
    timingFunction: ease-out
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
  caption:
    textColor: "{colors.muted}"
    typography: "{typography.small}"
  navigation:
    backgroundColor: "{colors.inverse}"
    height: 69px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    height: 72px
    padding: 24px 24px
  button-secondary:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    rounded: "{rounded.none}"
    height: 46px
    padding: 12px 16px
  card:
    backgroundColor: "{colors.background}"
    rounded: "{rounded.none}"
    padding: 32px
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

# GitLab

## Overview

GitLab has a light interface: cool near-black (#18171d) text on off-white (#fcfbfc). Actions are cool near-black (#18171d), so color comes from pictures and small accents. Everything is set in GitLab Sans.

Measured with StyleGrab on https://about.gitlab.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#fcfbfc):** off-white, the page itself, about 18 % of the page.
- **Surface (#e8e7eb):** cool very light gray, panels and cards that sit on the page, about 12 % of the page.
- **Inverse (#18171d):** cool near-black, sections that switch to the opposite tone, about 49 % of the page.
- **Text (#18171d):** cool near-black, headlines and running text.
- **Muted (#74717a):** cool gray, secondary text, captions and labels.
- **Border (#d1d0d3):** cool light gray, hairlines between areas.
- **Primary (#18171d):** cool near-black, the main button and other actions; text on it is #fcfbfc.
- **Accent 1 (#fc6d26):** vivid red-orange, an accent for highlights and illustrations.

Largest gradient on the page: `repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.1) 0px, rgba(255, 255, 255, 0.1) 1px, rgba(0, 0, 0, 0) 1px, rgba(0, 0, 0, 0) 33.3333%)`.

## Typography

- **GitLab Sans** for headings, body text and navigation, weights 400, 580 and 660. Check its license before you use it.
- **GitLab Mono** for small parts of the page, weights 400, 500 and 700. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | GitLab Sans | 96px | 660 | 1.04 | -0.03em | 48px |
| Section headline | GitLab Sans | 64px | 660 | 1.06 | -0.03em | 48px |
| Card headline | GitLab Sans | 24px | 580 | 1.17 | -0.02em | same |
| Small headline | GitLab Sans | 18px | 660 | 1.56 | 0 | same |
| Running text | GitLab Sans | 14px | 400 | 1.57 | 0 | same |
| Small text | GitLab Mono | 11px | 400 | 1.5 | 0.22em | same |
| Navigation | GitLab Sans | 16px | 400 | 1.5 | 0 | same |
| Buttons | GitLab Sans | 18px | 580 | 1.22 | 0 | same |

## Layout

- Side margin 48px on large screens, 16px on phones.
- Sections have 96px of space above and below.
- Distances follow a 8px grid.
- Most used distances: 8px, 10px, 11px, 12px, 16px, 24px, 32px, 48px, 64px and 96px.
- The layout changes at 426px, 576px, 768px, 1025px, 1200px and 1400px.

## Elevation & Depth

The design is flat: no drop shadows. Areas are separated by hairlines in #d1d0d3.

## Shapes

- Buttons: square.
- Cards: square.
- Radii on the page: 4px and full.

## Motion

Links and buttons change state in `180ms ease-out`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background `linear-gradient(-90deg, rgba(119, 89, 194, 0.3), rgba(229, 60, 151, 0.3) 34%, rgba(252, 109, 38, 0.3)), #18171d`, text #fcfbfc, square, 72px high, border 1px solid #46454a, 18px weight 580; the page shows it on #18171d.
- **Second button:** background #fcfbfc, text #18171d, square, 46px high, border 1px solid #fcfbfc, 18px weight 580; the page shows it on #18171d; on the page's own background (#fcfbfc) it would not show, so turn it around there (background #18171d, text #fcfbfc).
- **Card:** background #fcfbfc, square, border 1px solid #d1d0d3, 32px padding.
- **Navigation bar:** 69px high, background #18171d, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #18171d for the main action on a screen.
- Do use the accents (#fc6d26) in small areas only.
- Do keep headlines heavy (weight 660).
- Do tighten large headlines (-0.03em); leave running text at normal spacing.
- Don't add drop shadows.
- Do keep the corners of buttons square.
