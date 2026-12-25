---
version: alpha
name: "Spotify"
description: "Design system of open.spotify.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#000000"
  text: "#ffffff"
  muted: "#b3b3b3"
  primary: "#ffffff"
  on-primary: "#000000"
typography:
  display:
    fontFamily: Spotify Mix UI
    fontSize: 16px
    fontWeight: 700
  body:
    fontFamily: Spotify Mix UI
    fontSize: 16px
    fontWeight: 400
  small:
    fontFamily: Spotify Mix UI
    fontSize: 14px
    fontWeight: 400
  nav:
    fontFamily: Spotify Mix UI
    fontSize: 16px
    fontWeight: 700
  button:
    fontFamily: Spotify Mix UI
    fontSize: 16px
    fontWeight: 700
  phone:
    body:
      fontFamily: Spotify Mix UI
      fontSize: 13px
      fontWeight: 400
rounded:
  sm: 6px
  md: 8px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 20px
  2xl: 32px
  3xl: 172px
motion:
  state-change:
    duration: 150ms
    timingFunction: cubic-bezier(0.3, 0, 0, 1)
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
    height: 48px
    padding: 8px 32px
  card:
    backgroundColor: "#1f1f1f"
    rounded: "{rounded.md}"
    padding: 20px
  input:
    backgroundColor: "#1f1f1f"
    textColor: "{colors.text}"
    rounded: "{rounded.full}"
    height: 48px
    padding: 0 48px
---

# Spotify

## Overview

Spotify has a dark interface: white (#ffffff) text on black (#000000). Actions are white (#ffffff), so color comes from pictures and small accents. Everything is set in Spotify Mix UI.

Measured with StyleGrab on https://open.spotify.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#000000):** black, the page itself, about 16 % of the page. The site calls it `--background-press`.
- **Text (#ffffff):** white, headlines and running text. The site calls it `--text-base`.
- **Muted (#b3b3b3):** gray, secondary text, captions and labels. The site calls it `--text-subdued`.
- **Primary (#ffffff):** white, the main button and other actions; text on it is #000000. The site calls it `--essential-base`.

Largest gradient on the page: `linear-gradient(90deg, rgb(175, 40, 150), rgb(80, 155, 245))`.

## Typography

- **Spotify Mix UI** for headings, body text and navigation, weights 400 and 700. Check its license before you use it.
- **Spotify Mix UI Title** for headings, weight 700. Check its license before you use it.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Spotify Mix UI | 16px | 700 | normal | 0 | same |
| Running text | Spotify Mix UI | 16px | 400 | normal | 0 | 13px |
| Small text | Spotify Mix UI | 14px | 400 | normal | 0 | same |
| Navigation | Spotify Mix UI | 16px | 700 | normal | 0 | same |
| Buttons | Spotify Mix UI | 16px | 700 | normal | 0 | same |

## Layout

- Distances follow a 4px grid.
- Most used distances: 2px, 4px, 8px, 12px, 16px, 20px, 24px, 32px and 172px.
- The layout changes at 400px, 426px, 550px, 600px and 768px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 8px 24px rgba(0, 0, 0, 0.5)`

## Shapes

- Buttons: fully rounded.
- Cards: 8px radius.
- Text fields: fully rounded.
- Radii on the page: 6px, 8px and full.

## Motion

Links and buttons change state in `150ms cubic-bezier(0.3, 0, 0, 1)`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #ffffff, text #000000, fully rounded, 48px high, 16px weight 700.
- **Card:** background #1f1f1f, 8px radius, 20px padding.
- **Text field:** background #1f1f1f, fully rounded, 48px high.

## Do's and Don'ts

- Do keep #ffffff for the main action on a screen.
- Don't add further colors: the page gets by with the ones above.
- Do keep headlines heavy (weight 700).
- Do make buttons fully rounded.
