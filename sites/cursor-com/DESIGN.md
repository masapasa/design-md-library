---
version: alpha
name: "Cursor"
description: "Design system of cursor.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#f7f7f4"
  surface: "#f2f1ed"
  text: "#26251e"
  muted: "#787771"
  border: "#e2e2de"
  primary: "#26251e"
  on-primary: "#f7f7f4"
  link: "#f54e00"
  accent-1: "#c08532"
  dark:
    background: "#14120b"
    surface: "#1b1913"
    text: "#edecec"
    muted: "#999896"
    border: "#2a2822"
    primary: "#edecec"
    on-primary: "#14120b"
    link: "#f54e00"
typography:
  display:
    fontFamily: Cursor Gothic
    fontSize: 26px
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: -0.012em
  h2:
    fontFamily: Cursor Gothic
    fontSize: 22px
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: -0.005em
  h3:
    fontFamily: EB Garamond
    fontSize: 19.2px
    fontWeight: 500
    lineHeight: 1.5
  body:
    fontFamily: Cursor Gothic
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0.005em
  small:
    fontFamily: Berkeley Mono
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.63
  nav:
    fontFamily: Cursor Gothic
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  button:
    fontFamily: Cursor Gothic
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1
  code:
    fontFamily: Berkeley Mono
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.43
  phone:
    display:
      fontFamily: Cursor Gothic
      fontSize: 24.4px
      fontWeight: 400
      lineHeight: 1.25
    h2:
      fontFamily: Cursor Gothic
      fontSize: 20.6px
      fontWeight: 400
      lineHeight: 1.3
    body:
      fontFamily: Cursor Gothic
      fontSize: 15px
      fontWeight: 400
      lineHeight: 1.5
rounded:
  sm: 4px
  md: 8px
  lg: 10px
  full: 9999px
spacing:
  xs: 4px
  sm: 5px
  md: 8px
  lg: 10px
  xl: 15px
  2xl: 67px
  gutter: 20px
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
  link:
    textColor: "{colors.link}"
  navigation:
    backgroundColor: "#ffffff"
    height: 52px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 43px
    padding: 12px 22px
  button-primary-hover:
    backgroundColor: "#3b3a33"
  button-secondary:
    backgroundColor: "#e6e5e0"
    textColor: "{colors.text}"
    rounded: "{rounded.full}"
    height: 43px
    padding: 12px 22px
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.sm}"
    padding: 18px
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    height: 65px
    padding: 0 8px
  panel:
    backgroundColor: "{colors.surface}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
  highlight-1:
    backgroundColor: "{colors.accent-1}"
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
  link-dark:
    textColor: "{colors.dark.link}"
---

# Cursor

## Overview

Cursor has a light interface: cool near-black (#26251e) text on warm off-white (#f7f7f4). Actions are cool near-black (#26251e), so color comes from pictures and small accents. Everything is set in Cursor Gothic. There is a dark theme too, which follows the visitor's system setting.

Measured with StyleGrab on https://cursor.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#f7f7f4):** warm off-white, the page itself, about 43 % of the page. The site calls it `--color-theme-bg`.
- **Surface (#f2f1ed):** warm very light gray, panels and cards that sit on the page, about 41 % of the page. The site calls it `--color-theme-card-hex`.
- **Text (#26251e):** cool near-black, headlines and running text. The site calls it `--prose-body`.
- **Muted (#787771):** warm gray, secondary text, captions and labels.
- **Border (#e2e2de):** cool very light gray, hairlines between areas.
- **Primary (#26251e):** cool near-black, the main button and other actions; text on it is #f7f7f4. The site calls it `--color-theme-button-bg`.
- **Link (#f54e00):** vivid red-orange, links in running text. The site calls it `--color-theme-accent`.
- **Accent 1 (#c08532):** amber, an accent for highlights and illustrations.

### Dark theme

- **Background (#14120b):** warm near-black.
- **Surface (#1b1913):** warm near-black.
- **Text (#edecec):** very light gray.
- **Muted (#999896):** gray.
- **Border (#2a2822):** warm near-black.
- **Primary (#edecec):** very light gray.
- **Link (#f54e00):** vivid red-orange.

Largest gradient on the page: `linear-gradient(oklab(0.263084 -0.00230259 0.0124794 / 0.05) 0%, oklab(0.263084 -0.00230259 0.0124794 / 0.05) 100%), linear-gradient(rgb(242, 241, 237) 0%, rgb(242, 241, 237) 100%)`.

## Typography

- **Cursor Gothic** for headings, body text and navigation, weight 400. Check its license before you use it.
- **System UI** for small parts of the page, weights 400 and 500. The visitor's own system font.
- **Berkeley Mono** for code, weights 400, 500 and 700. It is sold by U.S. Graphics Company. Without a license use JetBrains Mono, which is free on Google Fonts and looks similar.
- **EB Garamond** for small parts of the page, weights 400 and 500. It is free on Google Fonts.
- **Lato** for small parts of the page, weights 400 and 600. It is free on Google Fonts.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Cursor Gothic | 26px | 400 | 1.25 | -0.012em | 24.4px |
| Section headline | Cursor Gothic | 22px | 400 | 1.3 | -0.005em | 20.6px |
| Card headline | EB Garamond | 19.2px | 500 | 1.5 | 0 | same |
| Running text | Cursor Gothic | 16px | 400 | 1.5 | 0.005em | 15px |
| Small text | Berkeley Mono | 12px | 400 | 1.63 | 0 | same |
| Navigation | Cursor Gothic | 14px | 400 | 1.5 | 0 | same |
| Buttons | Cursor Gothic | 16px | 400 | 1 | 0 | same |
| Code | Berkeley Mono | 13px | 400 | 1.43 | 0 | same |

## Layout

- Side margin 20px.
- Sections have 67px of space above and below.
- Most used distances: 2px, 3px, 4px, 5px, 6px, 8px, 10px, 12px, 15px, 16px and 18px.
- The layout changes at 420px, 550px, 660px, 900px, 1140px and 1380px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 28px 70px rgba(0, 0, 0, 0.14), 0 14px 32px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(39, 39, 29, 0.1)`
- `0 22px 70px 4px rgba(0, 0, 0, 0.3), 0 0 0 0.5px rgba(0, 0, 0, 0.15)`
- `0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 12px 24px -8px rgba(0, 0, 0, 0.15), 0 0 0 0.5px rgba(39, 39, 29, 0.1)`

## Shapes

- Buttons: fully rounded.
- Cards: 4px radius.
- Text fields: 8px radius.
- Radii on the page: 4px, 8px, 10px and full.

## Motion

Links and buttons change state in `150ms cubic-bezier(0.4, 0, 0.2, 1)`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #26251e, text #f7f7f4, fully rounded, 43px high, border 1px solid #26251e, 16px weight 400; on hover background #3b3a33 and border 1px solid #3b3a33.
- **Second button:** background #e6e5e0, text #26251e, fully rounded, 43px high, 16px weight 400.
- **Card:** background #f2f1ed, 4px radius, 18px padding.
- **Text field:** background #f2f1ed, 8px radius, 65px high, border 1px solid #dddcd8.
- **Navigation bar:** 52px high, background #ffffff, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #26251e for the main action on a screen.
- Do use the accents (#c08532) in small areas only.
- Don't set headlines in bold: the main headline has weight 400.
- Do make buttons fully rounded.
- Don't copy this one: muted text on the page (#787771 on #f7f7f4) has a contrast of 4.18 : 1, below the 4.5 : 1 that WCAG AA asks for small text; #72716b would pass.
- Don't copy this one: links on the page (#f54e00 on #f7f7f4) has a contrast of 3.28 : 1, below the 4.5 : 1 that WCAG AA asks for small text; #ca4106 would pass.
- Don't copy this one: placeholder in a field (#8c8b85 on #f2f1ed) has a contrast of 3.02 : 1, below the 4.5 : 1 that WCAG AA asks for small text; #6f6e68 would pass.
