---
version: alpha
name: "Claude"
description: "Design system of claude.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#faf9f5"
  surface: "#ffffff"
  inverse: "#141413"
  text: "#30302e"
  heading: "#141413"
  muted: "#5e5d59"
  border: "#d1cfc5"
  primary: "#141413"
  on-primary: "#faf9f5"
  link: "#5e5d59"
  dark:
    background: "#141413"
    surface: "#1f1e1d"
    text: "#faf9f5"
    muted: "#87867f"
    border: "#30302e"
    primary: "#faf9f5"
    on-primary: "#141413"
    link: "#87867f"
typography:
  display:
    fontFamily: Anthropic Serif
    fontSize: 56px
    fontWeight: 400
    lineHeight: 1.15
  h2:
    fontFamily: Anthropic Serif
    fontSize: 52px
    fontWeight: 500
    lineHeight: 1.2
  h3:
    fontFamily: Anthropic Serif
    fontSize: 32px
    fontWeight: 500
    lineHeight: 1.1
  h4:
    fontFamily: Anthropic Serif
    fontSize: 19px
    fontWeight: 500
    lineHeight: 1.2
  body:
    fontFamily: Anthropic Sans
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.6
  small:
    fontFamily: Anthropic Sans
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0.01em
  nav:
    fontFamily: Anthropic Sans
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.6
  button:
    fontFamily: Anthropic Sans
    fontSize: 15px
    fontWeight: 500
    lineHeight: 1
  phone:
    display:
      fontFamily: Anthropic Serif
      fontSize: 51.2px
      fontWeight: 400
      lineHeight: 1.15
    h2:
      fontFamily: Anthropic Serif
      fontSize: 35.1px
      fontWeight: 500
      lineHeight: 1.2
    h3:
      fontFamily: Anthropic Serif
      fontSize: 23.6px
      fontWeight: 500
      lineHeight: 1.1
    h4:
      fontFamily: Anthropic Serif
      fontSize: 16.2px
      fontWeight: 500
      lineHeight: 1.2
rounded:
  xs: 4px
  sm: 8px
  md: 9.6px
  lg: 12px
  xl: 24px
spacing:
  2xs: 4px
  xs: 6px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 20px
  2xl: 32px
  3xl: 128px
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
  link:
    textColor: "{colors.link}"
  navigation:
    backgroundColor: "{colors.background}"
    height: 84px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    height: 36px
    padding: 8px 16px
  button-secondary:
    textColor: "{colors.heading}"
    rounded: "{rounded.md}"
    height: 44px
    padding: 8px 20px
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.xl}"
    padding: 32px
  input:
    backgroundColor: "#262624"
    textColor: "{colors.background}"
    rounded: "{rounded.lg}"
    height: 46px
    padding: 0 12px
  panel:
    backgroundColor: "{colors.surface}"
  inverse-section:
    backgroundColor: "{colors.inverse}"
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
  link-dark:
    textColor: "{colors.dark.link}"
---

# Claude

## Overview

Claude has a light interface: warm near-black (#30302e) text on warm off-white (#faf9f5). Actions are near-black (#141413), so color comes from pictures and small accents. Headlines are set in Anthropic Serif, running text in Anthropic Sans. There is a dark theme too, which follows the visitor's system setting.

Measured with StyleGrab on https://claude.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#faf9f5):** warm off-white, the page itself, about 49 % of the page. The site calls it `--theme-background-primary`.
- **Surface (#ffffff):** white, panels and cards that sit on the page, about 18 % of the page. The site calls it `--theme-checkbox-bg-unselected`.
- **Inverse (#141413):** near-black, sections that switch to the opposite tone, about 33 % of the page. The site calls it `--theme-button-primary-bg`.
- **Text (#30302e):** warm near-black, headlines and running text. The site calls it `--theme-brand-ink-muted`.
- **Heading (#141413):** near-black, headlines. The site calls it `--theme-input-text`.
- **Muted (#5e5d59):** warm dark gray, secondary text, captions and labels. The site calls it `--theme-button-tertiary-fg`.
- **Border (#d1cfc5):** warm light gray, hairlines between areas. The site calls it `--theme-border-secondary`.
- **Primary (#141413):** near-black, the main button and other actions; text on it is #faf9f5. The site calls it `--theme-brand-ink`.
- **Link (#5e5d59):** warm dark gray, links in running text. The site calls it `--color-gray-600`.

### Dark theme

- **Background (#141413):** near-black.
- **Surface (#1f1e1d):** near-black.
- **Text (#faf9f5):** warm off-white.
- **Muted (#87867f):** cool gray.
- **Border (#30302e):** warm near-black.
- **Primary (#faf9f5):** warm off-white.
- **Link (#87867f):** cool gray.

## Typography

- **Anthropic Sans** for headings, body text and navigation, weights 400, 500 and 600. Check its license before you use it.
- **Anthropic Serif** for headings, weights 400 and 500. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Anthropic Serif | 56px | 400 | 1.15 | 0 | 51.2px |
| Section headline | Anthropic Serif | 52px | 500 | 1.2 | 0 | 35.1px |
| Card headline | Anthropic Serif | 32px | 500 | 1.1 | 0 | 23.6px |
| Small headline | Anthropic Serif | 19px | 500 | 1.2 | 0 | 16.2px |
| Running text | Anthropic Sans | 17px | 400 | 1.6 | 0 | same |
| Small text | Anthropic Sans | 12px | 400 | 1.6 | 0.01em | same |
| Navigation | Anthropic Sans | 15px | 400 | 1.6 | 0 | same |
| Buttons | Anthropic Sans | 15px | 500 | 1 | 0 | same |

## Layout

- Sections have 128px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 4px, 6px, 8px, 12px, 16px, 20px, 24px and 32px.
- The layout changes at 567px, 663px, 834px, 1049px, 1200px and 1359px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 4px 20px rgba(98, 158, 218, 0.16)`
- `0 4px 24px rgba(0, 0, 0, 0.02), 0 4px 32px rgba(0, 0, 0, 0.02)`

## Shapes

- Buttons: 8px radius.
- Cards: 24px radius.
- Text fields: 12px radius.
- Radii on the page: 4px, 8px, 9.6px, 12px and 24px.

## Components

- **Main button:** background #141413, text #faf9f5, 8px radius, 36px high, 15px weight 500; on hover a different shadow.
- **Second button:** no background, text #141413, 9.6px radius, 44px high, border 1px solid #d1cfc5, 17px weight 400.
- **Card:** background #ffffff, 24px radius, border 1px solid #f0eee6, 32px padding.
- **Text field:** background #262624, 12px radius, 46px high, border 1px solid #3d3d3a.
- **Navigation bar:** 84px high, background #faf9f5, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #141413 for the main action on a screen.
- Don't add further colors: the page gets by with the ones above.
- Don't set headlines in bold: the main headline has weight 400.
- Do round buttons by 8px, not more.
- Don't copy this one: placeholder in a field (#87867f on #262624) has a contrast of 4.15 : 1, below the 4.5 : 1 that WCAG AA asks for small text; #8f8d86 would pass.
