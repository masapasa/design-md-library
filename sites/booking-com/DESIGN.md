---
version: alpha
name: "Booking.com"
description: "Design system of booking.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#f5f5f5"
  inverse: "#003b95"
  text: "#1a1a1a"
  muted: "#595959"
  border: "#e7e7e7"
  primary: "#006ce4"
  on-primary: "#ffffff"
  accent-1: "#003b95"
  accent-2: "#ffb700"
typography:
  display:
    fontFamily: Avenir Next
    fontSize: 48px
    fontWeight: 700
    lineHeight: 1.29
  h2:
    fontFamily: Avenir Next
    fontSize: 24px
    fontWeight: 700
    lineHeight: 1.33
  h3:
    fontFamily: system-ui
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.5
  h4:
    fontFamily: system-ui
    fontSize: 14px
    fontWeight: 700
    lineHeight: 1.43
  body:
    fontFamily: system-ui
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.43
  small:
    fontFamily: system-ui
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.5
  nav:
    fontFamily: system-ui
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.43
  button:
    fontFamily: system-ui
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.4
  phone:
    display:
      fontFamily: Avenir Next
      fontSize: 32px
      fontWeight: 700
      lineHeight: 1.29
rounded:
  sm: 4px
  md: 8px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 11px
  lg: 16px
  xl: 24px
  2xl: 32px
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
    height: 124px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    height: 50px
    padding: 4px 24px
  button-secondary:
    backgroundColor: "{colors.background}"
    textColor: "{colors.primary}"
    rounded: "{rounded.sm}"
    height: 36px
    padding: 4px 12px
  card:
    backgroundColor: "{colors.background}"
    rounded: "{rounded.md}"
    padding: 8px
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

# Booking.com

## Overview

Booking.com has a light interface: near-black (#1a1a1a) text on white (#ffffff), with vivid blue (#006ce4) for actions. Headlines are set in Avenir Next, running text in System UI.

Measured with StyleGrab on https://www.booking.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 78 % of the page. The site calls it `--bui_color_white`.
- **Surface (#f5f5f5):** off-white, panels and cards that sit on the page, about 13 % of the page. The site calls it `--bui_color_background_alt`.
- **Inverse (#003b95):** deep blue, sections that switch to the opposite tone, about 9 % of the page. The site calls it `--bui_color_brand_primary_background`.
- **Text (#1a1a1a):** near-black, headlines and running text. The site calls it `--bui_color_black`.
- **Muted (#595959):** dark gray, secondary text, captions and labels. The site calls it `--bui_color_foreground_alt`.
- **Border (#e7e7e7):** very light gray, hairlines between areas. The site calls it `--bui_color_border_alt`.
- **Primary (#006ce4):** vivid blue, the main button and other actions; text on it is #ffffff. The site calls it `--bui_color_cta_background`.
- **Accent 1 (#003b95):** deep blue, an accent for highlights and illustrations. The site calls it `--bui_color_brand_primary_background`.
- **Accent 2 (#ffb700):** vivid amber, an accent for highlights and illustrations. The site calls it `--bui_color_accent_background`.

Largest gradient on the page: `linear-gradient(0deg, rgba(0, 0, 0, 0.44) 0%, rgba(0, 0, 0, 0.51) 13.81%, rgba(0, 0, 0, 0.58) 28.27%, rgba(0, 0, 0, 0.65) 42.12%, rgba(0, 0, 0, 0.7) 56.28%, rgba(0, 0, 0, 0.74) 70.13%, rgba(0, 0, 0, 0.77) 84.88%, rgba(0, 0, 0, 0.78) 100%)`.

## Typography

- **System UI** for headings, body text and navigation, weights 400, 500 and 700. The visitor's own system font.
- **Avenir Next** for headings, weights 400 and 700. It is sold by Monotype. Without a license use Nunito Sans, which is free on Google Fonts and looks similar.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Avenir Next | 48px | 700 | 1.29 | 0 | 32px |
| Section headline | Avenir Next | 24px | 700 | 1.33 | 0 | same |
| Card headline | System UI | 16px | 700 | 1.5 | 0 | same |
| Small headline | System UI | 14px | 700 | 1.43 | 0 | same |
| Running text | System UI | 14px | 400 | 1.43 | 0 | same |
| Small text | System UI | 12px | 400 | 1.5 | 0 | same |
| Navigation | System UI | 14px | 400 | 1.43 | 0 | same |
| Buttons | System UI | 20px | 500 | 1.4 | 0 | same |

## Layout

- Distances follow a 4px grid.
- Most used distances: 2px, 4px, 8px, 11px, 12px, 16px, 24px and 32px.
- The layout changes at 400px, 426px and 550px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 2px 8px rgba(26, 26, 26, 0.16)`

## Shapes

- Buttons: 4px radius.
- Cards: 8px radius.
- Radii on the page: 4px, 8px and full.

## Components

- **Main button:** background #006ce4, text #ffffff, 4px radius, 50px high, border 1px solid #006ce4, 20px weight 500; the page shows it on #ffb700.
- **Second button:** background #ffffff, text #006ce4, 4px radius, 36px high, 14px weight 500; the page shows it on #003b95; on the page's own background (#ffffff) it would not show, so turn it around there (background #006ce4, text #ffffff).
- **Card:** background #ffffff, 8px radius, shadow `0 2px 8px rgba(26, 26, 26, 0.16)`, 8px padding.
- **Navigation bar:** 124px high, background #003b95.

## Do's and Don'ts

- Do keep #006ce4 for the main action on a screen.
- Do use the accents (#003b95 and #ffb700) in small areas only.
- Do keep headlines heavy (weight 700).
- Do round buttons by 4px, not more.
