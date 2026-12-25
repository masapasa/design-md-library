---
version: alpha
name: "Slack"
description: "Design system of slack.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  inverse: "#481a54"
  text: "#181818"
  border: "#e5e5e5"
  primary: "#730394"
  on-primary: "#ffffff"
  link: "#0b5cab"
  accent-1: "#481a54"
  accent-2: "#9602c7"
typography:
  display:
    fontFamily: ITC Avant Garde
    fontSize: 64px
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: -0.012em
  h2:
    fontFamily: ITC Avant Garde
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: -0.012em
  h3:
    fontFamily: ITC Avant Garde
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.33
    letterSpacing: -0.004em
  body:
    fontFamily: Salesforce Sans
    fontSize: 18px
    fontWeight: 400
  small:
    fontFamily: Salesforce Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.75
    letterSpacing: -0.001em
  nav:
    fontFamily: Salesforce Sans
    fontSize: 15px
    fontWeight: 700
  button:
    fontFamily: Salesforce Sans
    fontSize: 14px
    fontWeight: 700
    lineHeight: 1.29
    letterSpacing: 0.057em
  phone:
    display:
      fontFamily: ITC Avant Garde
      fontSize: 32px
      fontWeight: 700
      lineHeight: 1.06
    h2:
      fontFamily: ITC Avant Garde
      fontSize: 28px
      fontWeight: 700
      lineHeight: 1.25
rounded:
  sm: 4px
  md: 16px
  lg: 24px
  xl: 32px
  full: 9999px
spacing:
  2xs: 4px
  xs: 8px
  sm: 10px
  md: 13px
  lg: 24px
  xl: 32px
  2xl: 58px
  3xl: 72px
  gutter: 58px
motion:
  state-change:
    duration: 420ms
    timingFunction: cubic-bezier(0.165, 0.84, 0.44, 1)
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
  link:
    textColor: "{colors.link}"
  navigation:
    backgroundColor: "{colors.background}"
    height: 80px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    height: 57px
    padding: 19px 40px
  button-primary-hover:
    backgroundColor: "#491a55"
  button-secondary:
    textColor: "{colors.primary}"
    rounded: "{rounded.sm}"
    height: 57px
    padding: 19px 40px
  card:
    backgroundColor: "{colors.background}"
    rounded: "{rounded.lg}"
    padding: 24px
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

# Slack

## Overview

Slack has a light interface: near-black (#181818) text on white (#ffffff), with vivid magenta (#730394) for actions. Headlines are set in ITC Avant Garde, running text in Salesforce Sans.

Measured with StyleGrab on https://slack.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 82 % of the page. The site calls it `--article-theme-secondary`.
- **Inverse (#481a54):** deep magenta, sections that switch to the opposite tone, about 15 % of the page. The site calls it `--article-theme-primary`.
- **Text (#181818):** near-black, headlines and running text.
- **Border (#e5e5e5):** very light gray, hairlines between areas.
- **Primary (#730394):** vivid magenta, the main button and other actions; text on it is #ffffff.
- **Link (#0b5cab):** blue, links in running text.
- **Accent 1 (#481a54):** deep magenta, an accent for highlights and illustrations. The site calls it `--article-theme-primary`.
- **Accent 2 (#9602c7):** vivid magenta, an accent for highlights and illustrations.

Largest gradient on the page: `linear-gradient(rgb(255, 255, 255) 46.382%, rgb(239, 213, 255) 71.215%, rgb(229, 185, 254) 100%)`.

## Typography

- **Salesforce Sans** for body text and navigation, weights 300, 400 and 700. Check its license before you use it.
- **ITC Avant Garde** for headings, weights 400, 600 and 700. It is sold by Monotype. Without a license use Poppins, which is free on Google Fonts and looks similar.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | ITC Avant Garde | 64px | 700 | 1.06 | -0.012em | 32px |
| Section headline | ITC Avant Garde | 32px | 700 | 1.25 | -0.012em | 28px |
| Card headline | ITC Avant Garde | 24px | 600 | 1.33 | -0.004em | same |
| Running text | Salesforce Sans | 18px | 400 | normal | 0 | same |
| Small text | Salesforce Sans | 16px | 400 | 1.75 | -0.001em | same |
| Navigation | Salesforce Sans | 15px | 700 | normal | 0 | same |
| Buttons | Salesforce Sans | 14px | 700 | 1.29 | 0.057em | same |

## Layout

- Side margin 58px on large screens, 16px on phones.
- Sections have 96px of space above and below.
- Distances follow a 4px grid.
- Most used distances: 4px, 8px, 10px, 12px, 13px, 14px, 16px, 24px, 32px, 58px and 72px.
- The layout changes at 560px, 768px, 960px, 1024px, 1085px and 1280px.

## Elevation & Depth

Shadows in use, strongest first:

- `0 0 32px rgba(24, 24, 24, 0.1)`

## Shapes

- Buttons: 4px radius.
- Cards: 24px radius.
- Radii on the page: 4px, 16px, 24px, 32px and full.

## Motion

Links and buttons change state in `420ms cubic-bezier(0.165, 0.84, 0.44, 1)`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #730394, text #ffffff, 4px radius, 57px high, 14px weight 700, capital letters; on hover background #491a55.
- **Second button:** no background, text #730394, 4px radius, 57px high, border 1px solid #730394, 14px weight 700, capital letters.
- **Card:** background #ffffff, 24px radius, border 1px solid #e5e5e5, 24px padding.
- **Navigation bar:** 80px high, background #ffffff, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #730394 for the main action on a screen.
- Do use the accents (#481a54 and #9602c7) in small areas only.
- Do keep headlines heavy (weight 700).
- Do round buttons by 4px, not more.
