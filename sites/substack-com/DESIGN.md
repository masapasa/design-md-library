---
version: alpha
name: "Substack"
description: "Design system of substack.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#f5f5f5"
  text: "#363737"
  muted: "#777777"
  border: "#ebebeb"
  primary: "#ff6719"
  on-primary: "#ffffff"
  dark:
    background: "#161718"
    surface: "#212223"
    text: "#eeeeee"
    muted: "#777777"
    border: "#2c2d2e"
    primary: "#ff6719"
    on-primary: "#ffffff"
typography:
  display:
    fontFamily: Cahuenga
    fontSize: 60.3px
    fontWeight: 400
    lineHeight: 1.11
  h2:
    fontFamily: Cahuenga
    fontSize: 48.3px
    fontWeight: 400
    lineHeight: 1.11
  h3:
    fontFamily: system-ui
    fontSize: 20px
    fontWeight: 700
    lineHeight: 1.25
  body:
    fontFamily: system-ui
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.45
  small:
    fontFamily: system-ui
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  nav:
    fontFamily: system-ui
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.33
  button:
    fontFamily: system-ui
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.33
  phone:
    display:
      fontFamily: Cahuenga
      fontSize: 32px
      fontWeight: 400
      lineHeight: 1.11
    h2:
      fontFamily: Cahuenga
      fontSize: 24px
      fontWeight: 400
      lineHeight: 1.11
    body:
      fontFamily: system-ui
      fontSize: 15px
      fontWeight: 400
      lineHeight: 1.45
rounded:
  sm: 6px
  md: 8px
  lg: 12px
  xl: 20px
  full: 9999px
spacing:
  xs: 4px
  sm: 6px
  md: 8px
  lg: 10px
  xl: 14px
  2xl: 18px
  3xl: 24px
  gutter: 48px
  container: 1184px
motion:
  state-change:
    duration: 160ms
    timingFunction: cubic-bezier(0.2, 0.8, 0.2, 1)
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
    height: 64px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    height: 40px
    padding: 0 16px
  button-primary-hover:
    backgroundColor: "#d74d00"
  button-secondary:
    textColor: "{colors.muted}"
    rounded: "{rounded.full}"
    height: 42px
    padding: 0 16px
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.xl}"
    padding: 16px
  panel:
    backgroundColor: "{colors.surface}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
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
---

# Substack

## Overview

Substack has a light interface: near-black (#363737) text on white (#ffffff), with vivid red-orange (#ff6719) for actions. Headlines are set in Cahuenga, running text in System UI. There is a dark theme too, which follows the visitor's system setting.

Measured with StyleGrab on https://substack.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 56 % of the page. The site calls it `--color-utility-white`.
- **Surface (#f5f5f5):** off-white, panels and cards that sit on the page, about 38 % of the page.
- **Text (#363737):** near-black, headlines and running text. The site calls it `--color-fg-primary`.
- **Muted (#777777):** gray, secondary text, captions and labels. The site calls it `--color-fg-secondary`.
- **Border (#ebebeb):** very light gray, hairlines between areas.
- **Primary (#ff6719):** vivid red-orange, the main button and other actions; text on it is #ffffff. The site calls it `--color-accent`.

### Dark theme

- **Background (#161718):** near-black.
- **Surface (#212223):** near-black.
- **Text (#eeeeee):** very light gray.
- **Muted (#777777):** gray.
- **Border (#2c2d2e):** near-black.
- **Primary (#ff6719):** vivid red-orange.

Largest gradient on the page: `radial-gradient(80% 60% at 100% 0%, rgba(255, 255, 255, 0.12) 0%, rgba(0, 0, 0, 0) 70%), linear-gradient(150deg, oklab(0.717158 0.122213 0.114459) 0%, rgb(244, 106, 37) 50%, oklab(0.636697 0.136525 0.120361) 100%)`.

## Typography

- **System UI** for body text and navigation, weights 400, 500, 600 and 700. The visitor's own system font.
- **Apple System Ui Serif** for small parts of the page, weights 400 and 700. Check its license before you use it.
- **Cahuenga** for headings, weights 400 and 600. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Cahuenga | 60.3px | 400 | 1.11 | 0 | 32px |
| Section headline | Cahuenga | 48.3px | 400 | 1.11 | 0 | 24px |
| Card headline | System UI | 20px | 700 | 1.25 | 0 | same |
| Running text | System UI | 17px | 400 | 1.45 | 0 | 15px |
| Small text | System UI | 14px | 400 | 1.5 | 0 | same |
| Navigation | System UI | 15px | 600 | 1.33 | 0 | same |
| Buttons | System UI | 15px | 600 | 1.33 | 0 | same |

## Layout

- Content is at most 1184px wide and centered.
- Side margin 48px on large screens, 16px on phones.
- Distances follow a 4px grid.
- Most used distances: 2px, 4px, 6px, 8px, 10px, 12px, 14px, 16px, 18px and 24px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 1px 2px rgba(0, 0, 0, 0.2), 0 28px 56px -24px rgba(0, 0, 0, 0.6)`
- `inset 0 0 0 1px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.04)`
- `inset 0 1px 0 rgba(255, 255, 255, 0.2), inset 0 -1px 0 rgba(0, 0, 0, 0.1)`

## Shapes

- Buttons: 8px radius.
- Cards: 20px radius.
- Radii on the page: 6px, 8px, 12px, 20px and full.

## Motion

Links and buttons change state in `160ms cubic-bezier(0.2, 0.8, 0.2, 1)`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #ff6719, text #ffffff, 8px radius, 40px high, 15px weight 600; on hover background #d74d00.
- **Second button:** no background, text #777777, fully rounded, 42px high, border 1px solid #e6e6e6, 14px weight 600.
- **Card:** background #f5f5f5, 20px radius, 16px padding.
- **Navigation bar:** 64px high, background #ffffff.

## Do's and Don'ts

- Do keep #ff6719 for the main action on a screen.
- Don't add further colors: the page gets by with the ones above.
- Don't set headlines in bold: the main headline has weight 400.
- Do round buttons by 8px, not more.
- Don't copy this one: muted text on the page (#777777 on #ffffff) has a contrast of 4.48 : 1, below the 4.5 : 1 that WCAG AA asks for small text; #767676 would pass.
- Don't copy this one: main button (#ffffff on #ff6719) has a contrast of 2.91 : 1, below the 4.5 : 1 that WCAG AA asks for small text; with #cb4e07 as the background it would pass.
- Don't copy this one: second button (#777777 on #ffffff) has a contrast of 4.48 : 1, below the 4.5 : 1 that WCAG AA asks for small text; #767676 would pass.
