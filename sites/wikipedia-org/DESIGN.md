---
version: alpha
name: "Wikipedia"
description: "Design system of wikipedia.org, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#f7d9c9"
  text: "#000000"
  heading: "#202122"
  muted: "#54595d"
  border: "#a2a9b1"
  primary: "#3366cc"
  on-primary: "#ffffff"
  dark:
    background: "#101418"
    surface: "#202122"
    text: "#ffffff"
    heading: "#eaecf0"
    muted: "#a2a9b1"
    border: "#54595d"
    primary: "#88a3e8"
    on-primary: "#111111"
typography:
  display:
    fontFamily: Georgia
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.03
  h2:
    fontFamily: system-ui
    fontSize: 25.5px
    fontWeight: 700
    lineHeight: 1.15
  body:
    fontFamily: system-ui
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.53
  small:
    fontFamily: system-ui
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.5
  nav:
    fontFamily: system-ui
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.6
  phone:
    h2:
      fontFamily: system-ui
      fontSize: 24px
      fontWeight: 700
      lineHeight: 1.15
    body:
      fontFamily: system-ui
      fontSize: 16px
      fontWeight: 400
      lineHeight: 1.53
rounded:
  sm: 2px
  md: 10px
spacing:
  xs: 4px
  sm: 5px
  md: 8px
  lg: 11px
  xl: 15px
  2xl: 20px
  3xl: 42px
  gutter: 13px
motion:
  state-change:
    duration: 100ms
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
  button-secondary:
    textColor: "{colors.primary}"
    rounded: "{rounded.sm}"
    height: 36px
    padding: 6px 12px
  input:
    backgroundColor: "{colors.background}"
    textColor: "{colors.heading}"
    rounded: "{rounded.sm}"
    height: 44px
    padding: 0 12px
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
  heading-dark:
    textColor: "{colors.dark.heading}"
---

# Wikipedia

## Overview

Wikipedia has a light interface: black (#000000) text on white (#ffffff), with blue (#3366cc) for actions. Headlines are set in Georgia, running text in System UI. There is a dark theme too, which follows the visitor's system setting.

Measured with StyleGrab on https://www.wikipedia.org/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 68 % of the page. The site calls it `--background-color-base`.
- **Surface (#f7d9c9):** peach, panels and cards that sit on the page, about 16 % of the page.
- **Text (#000000):** black, headlines and running text.
- **Heading (#202122):** near-black, headlines. The site calls it `--color-base`.
- **Muted (#54595d):** cool dark gray, secondary text, captions and labels. The site calls it `--color-subtle`.
- **Border (#a2a9b1):** cool gray, hairlines between areas. The site calls it `--border-color-base`.
- **Primary (#3366cc):** blue, links and other actions; text on it is #ffffff. The site calls it `--accent-color-base`.

### Dark theme

- **Background (#101418):** cool near-black.
- **Surface (#202122):** near-black.
- **Text (#ffffff):** white.
- **Heading (#eaecf0):** cool very light gray.
- **Muted (#a2a9b1):** cool gray.
- **Border (#54595d):** cool dark gray.
- **Primary (#88a3e8):** blue.

## Typography

- **System UI** for body text and navigation, weights 400, 500 and 700. The visitor's own system font.
- **Georgia** for headings, weights 400 and 700. It is installed on Windows and Apple devices; elsewhere Gelasio, free on Google Fonts, looks similar.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Georgia | 32px | 700 | 1.03 | 0 | same |
| Section headline | System UI | 25.5px | 700 | 1.15 | 0 | 24px |
| Running text | System UI | 17px | 400 | 1.53 | 0 | 16px |
| Small text | System UI | 13px | 400 | 1.5 | 0 | same |
| Navigation | System UI | 13px | 400 | 1.6 | 0 | same |

## Layout

- Side margin 13px on large screens, 15px on phones.
- Sections have 42px of space above and below.
- Most used distances: 4px, 5px, 6px, 8px, 11px, 12px, 13px, 15px, 16px, 20px and 24px.
- The layout changes at 720px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 0 15px rgba(50, 50, 50, 0.25)`

## Shapes

- Text fields: 2px radius.
- Radii on the page: 2px and 10px.

## Motion

Links and buttons change state in `100ms ease`. Honour `prefers-reduced-motion`.

## Components

- **Second button:** no background, text #3366cc, 2px radius, 36px high, border 1px solid #a2a9b1, 14px weight 700.
- **Text field:** background #ffffff, 2px radius, 44px high, border 1px solid #3366cc.

## Do's and Don'ts

- Do keep #3366cc for the main action on a screen.
- Don't add further colors: the page gets by with the ones above.
- Do keep headlines heavy (weight 700).
