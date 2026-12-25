---
version: alpha
name: "Twitch"
description: "Design system of twitch.tv, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#f7f7f8"
  surface: "#ededef"
  inverse: "#451093"
  text: "#0e0e10"
  heading: "#5c16c5"
  muted: "#3b3b44"
  primary: "#9147ff"
  on-primary: "#ffffff"
  link: "#5c16c5"
  accent-1: "#451093"
  accent-2: "#eb0400"
typography:
  display:
    fontFamily: Roobert
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: -0.01em
  h2:
    fontFamily: Roobert
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: -0.01em
  h4:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.4
  body:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.4
  small:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1.4
  nav:
    fontFamily: Roobert
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: -0.01em
  button:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1
rounded:
  sm: 2px
  md: 4px
  lg: 6px
  xl: 8px
  full: 9999px
spacing:
  xs: 4px
  sm: 5px
  md: 8px
  lg: 16px
  xl: 20px
  2xl: 40px
  gutter: 16px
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
    backgroundColor: "#ffffff"
    height: 50px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 32px
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.full}"
    height: 32px
  input:
    backgroundColor: "#ffffff"
    textColor: "{colors.text}"
    rounded: "{rounded.xl}"
    height: 36px
    padding: 0 12px
  panel:
    backgroundColor: "{colors.surface}"
  inverse-section:
    backgroundColor: "{colors.inverse}"
  highlight-1:
    backgroundColor: "{colors.accent-1}"
  highlight-2:
    backgroundColor: "{colors.accent-2}"
---

# Twitch

## Overview

Twitch has a light interface: cool near-black (#0e0e10) text on off-white (#f7f7f8), with vivid violet (#9147ff) for actions. Headlines are set in Roobert, running text in Inter.

Measured with StyleGrab on https://www.twitch.tv/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#f7f7f8):** off-white, the page itself, about 64 % of the page. The site calls it `--color-background-body`.
- **Surface (#ededef):** very light gray, panels and cards that sit on the page, about 19 % of the page.
- **Inverse (#451093):** deep violet, sections that switch to the opposite tone, about 11 % of the page. The site calls it `--color-background-accent-alt`.
- **Text (#0e0e10):** cool near-black, headlines and running text. The site calls it `--color-text-alt`.
- **Heading (#5c16c5):** vivid violet, headlines. The site calls it `--color-text-link`.
- **Muted (#3b3b44):** cool near-black, secondary text, captions and labels. The site calls it `--color-text-alt-2`.
- **Primary (#9147ff):** vivid violet, the main button and other actions; text on it is #ffffff. The site calls it `--color-accent`.
- **Link (#5c16c5):** vivid violet, links in running text. The site calls it `--color-background-accent`.
- **Accent 1 (#451093):** deep violet, an accent for highlights and illustrations. The site calls it `--color-twitch-purple-6`.
- **Accent 2 (#eb0400):** vivid red, an accent for highlights and illustrations. The site calls it `--color-error`.

Largest gradient on the page: `linear-gradient(rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.5) 40%, rgb(0, 0, 0) 100%)`.

## Typography

- **Inter** for body text, weights 400 and 600. It is free on Google Fonts.
- **Roobert** for headings and navigation, weights 500 and 600. It is sold by Displaay. Without a license use DM Sans, which is free on Google Fonts and looks similar.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | Roobert | 18px | 500 | 1.1 | -0.01em | same |
| Section headline | Roobert | 18px | 500 | 1.1 | -0.01em | same |
| Small headline | Inter | 14px | 600 | 1.4 | 0 | same |
| Running text | Inter | 14px | 400 | 1.4 | 0 | same |
| Small text | Inter | 12px | 600 | 1.4 | 0 | same |
| Navigation | Roobert | 18px | 500 | 1.1 | -0.01em | same |
| Buttons | Inter | 14px | 600 | 1 | 0 | same |

## Layout

- Side margin 16px on large screens, 24px on phones.
- Most used distances: 2px, 3px, 4px, 5px, 6px, 8px, 16px, 20px, 24px and 40px.
- The layout changes at 768px, 920px and 1440px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 6px 16px rgba(0, 0, 0, 0.22), 0 0 4px rgba(0, 0, 0, 0.08)`
- `0 1px 2px rgba(0, 0, 0, 0.13), 0 0 2px rgba(0, 0, 0, 0.08)`

## Shapes

- Buttons: fully rounded.
- Text fields: 8px radius.
- Radii on the page: 2px, 4px, 6px, 8px and full.

## Components

- **Main button:** background #9147ff, text #ffffff, fully rounded, 32px high, 14px weight 600.
- **Second button:** background #ededef, text #0e0e10, fully rounded, 32px high, 14px weight 600.
- **Text field:** background #ffffff, 8px radius, 36px high, border 1px solid #808084.
- **Navigation bar:** 50px high, background #ffffff.

## Do's and Don'ts

- Do keep #9147ff for the main action on a screen.
- Do use the accents (#451093 and #eb0400) in small areas only.
- Do keep headlines at weight 500, not bolder.
- Do make buttons fully rounded.
