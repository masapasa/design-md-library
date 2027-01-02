---
version: alpha
name: "Salesforce"
description: "Design system of salesforce.com, measured by stylegrab.dev on December 25, 2026"
colors:
  background: "#ffffff"
  surface: "#eaf5fe"
  inverse: "#520170"
  text: "#023248"
  primary: "#066afe"
  on-primary: "#ffffff"
  link: "#023248"
  accent-1: "#520170"
  accent-2: "#001e5b"
  accent-3: "#04e1cb"
  accent-4: "#730393"
  accent-5: "#022ac0"
typography:
  display:
    fontFamily: ITC Avant Garde
    fontSize: 80px
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: -0.025em
  h2:
    fontFamily: ITC Avant Garde
    fontSize: 42px
    fontWeight: 400
    lineHeight: 1.25
  h3:
    fontFamily: ITC Avant Garde
    fontSize: 24px
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: Salesforce Sans
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: Salesforce Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.63
  nav:
    fontFamily: Salesforce Sans
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.75
  button:
    fontFamily: ITC Avant Garde
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: -0.025em
  phone:
    display:
      fontFamily: ITC Avant Garde
      fontSize: 40px
      fontWeight: 400
      lineHeight: 1.1
    h2:
      fontFamily: ITC Avant Garde
      fontSize: 24px
      fontWeight: 400
      lineHeight: 1.25
    h3:
      fontFamily: ITC Avant Garde
      fontSize: 18px
      fontWeight: 400
      lineHeight: 1.5
    body:
      fontFamily: Salesforce Sans
      fontSize: 16px
      fontWeight: 400
      lineHeight: 1.5
rounded:
  sm: 6px
  md: 16px
  lg: 24px
  xl: 30px
  full: 9999px
spacing:
  2xs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 20px
  xl: 32px
  2xl: 40px
  3xl: 64px
  gutter: 64px
motion:
  state-change:
    duration: 150ms
    timingFunction: cubic-bezier(0.4, 0, 0.2, 1)
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
  link:
    textColor: "{colors.link}"
  navigation:
    backgroundColor: "{colors.background}"
    height: 96px
    typography: "{typography.nav}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    height: 48px
    padding: 16px 20px
  button-primary-hover:
    backgroundColor: "{colors.accent-5}"
  button-secondary:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    rounded: "{rounded.full}"
    height: 56px
    padding: 16px 20px
  panel:
    backgroundColor: "{colors.surface}"
  inverse-section:
    backgroundColor: "{colors.inverse}"
  highlight-1:
    backgroundColor: "{colors.accent-1}"
  highlight-2:
    backgroundColor: "{colors.accent-2}"
  highlight-3:
    backgroundColor: "{colors.accent-3}"
  highlight-4:
    backgroundColor: "{colors.accent-4}"
  highlight-5:
    backgroundColor: "{colors.accent-5}"
---

# Salesforce

## Overview

Salesforce has a light interface: navy (#023248) text on white (#ffffff), with vivid blue (#066afe) for actions. Headlines are set in ITC Avant Garde, running text in Salesforce Sans.

Measured with StyleGrab on https://www.salesforce.com/ on December 25, 2026, on a 1440 px wide screen. Every value was read from the visible page.

## Colors

- **Background (#ffffff):** white, the page itself, about 90 % of the page. The site calls it `--sds-g-color-brand-base-1`.
- **Surface (#eaf5fe):** cool very light gray, panels and cards that sit on the page, about 3 % of the page. The site calls it `--pbc-g-cloud-blue-95`.
- **Inverse (#520170):** deep magenta, sections that switch to the opposite tone, about 6 % of the page.
- **Text (#023248):** navy, headlines and running text. The site calls it `--pbc-g-cloud-blue-20`.
- **Primary (#066afe):** vivid blue, the main button and other actions; text on it is #ffffff. The site calls it `--pbc-g-brand-default-color`.
- **Link (#023248):** navy, links in running text. The site calls it `--pbc-g-cloud-blue-20`.
- **Accent 1 (#520170):** deep magenta, an accent for highlights and illustrations.
- **Accent 2 (#001e5b):** navy, an accent for highlights and illustrations. The site calls it `--pbc-g-link-brandlabel-color`.
- **Accent 3 (#04e1cb):** teal, an accent for highlights and illustrations. The site calls it `--sds-g-color-palette-teal-80`.
- **Accent 4 (#730393):** vivid magenta, an accent for highlights and illustrations.
- **Accent 5 (#022ac0):** deep blue, an accent for highlights and illustrations. The site calls it `--q-launcher-background`.

Largest gradient on the page: `linear-gradient(rgb(2, 42, 192) 5%, rgb(6, 106, 254) 29%)`.

## Typography

- **Salesforce Sans** for body text and navigation, weights 400 and 700. Check its license before you use it.
- **ITC Avant Garde** for headings, weight 400. It is sold by Monotype. Without a license use Poppins, which is free on Google Fonts and looks similar.

| Style | Font | Size | Weight | Line height | Letter spacing | On phones |
|---|---|---|---|---|---|---|
| Main headline | ITC Avant Garde | 80px | 400 | 1.1 | -0.025em | 40px |
| Section headline | ITC Avant Garde | 42px | 400 | 1.25 | 0 | 24px |
| Card headline | ITC Avant Garde | 24px | 400 | 1.5 | 0 | 18px |
| Running text | Salesforce Sans | 18px | 400 | 1.5 | 0 | 16px |
| Small text | Salesforce Sans | 16px | 400 | 1.63 | 0 | same |
| Navigation | Salesforce Sans | 16px | 700 | 1.75 | 0 | same |
| Buttons | ITC Avant Garde | 16px | 400 | 1.5 | -0.025em | same |

## Layout

- Side margin 64px on large screens, 24px on phones.
- Sections have 64px of space above and below.
- Distances follow a 8px grid.
- Most used distances: 4px, 8px, 12px, 16px, 20px, 24px, 32px, 40px, 48px, 64px and 96px.
- The layout changes at 550px, 768px, 1024px, 1160px, 1280px and 1440px.

## Elevation & Depth

Shadows in use, strongest first:

- `1px 2px 2px rgba(6, 106, 254, 0.2), 2px 4px 4px rgba(6, 106, 254, 0.2), 4px 8px 8px rgba(6, 106, 254, 0.2), 8px 16px 16px rgba(6, 106, 254, 0.2), 16px 32px 32px rgba(6, 106, 254, 0.2)`
- `0 26px 26px rgba(6, 106, 254, 0.3), 0 50px 64px rgba(6, 106, 254, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.6)`
- `1px 2px 2px rgba(88, 103, 232, 0.2), 2px 4px 4px rgba(88, 103, 232, 0.2), 4px 8px 8px rgba(88, 103, 232, 0.2), 8px 16px 16px rgba(88, 103, 232, 0.2), 16px 32px 32px rgba(88, 103, 232, 0.2)`

## Shapes

- Buttons: fully rounded.
- Radii on the page: 6px, 16px, 24px, 30px and full.

## Motion

Links and buttons change state in `150ms cubic-bezier(0.4, 0, 0.2, 1)`. Honour `prefers-reduced-motion`.

## Components

- **Main button:** background #066afe, text #ffffff, fully rounded, 48px high, border 1px solid #2b80fe, 16px weight 400; on hover background #022ac0.
- **Second button:** background #ffffff, text #023248, fully rounded, 56px high, 16px weight 400; the page shows it on #520170; on the page's own background (#ffffff) it would not show, so turn it around there (background #023248, text #ffffff).
- **Navigation bar:** 96px high, background #ffffff, stays at the top while scrolling.

## Do's and Don'ts

- Do keep #066afe for the main action on a screen.
- Do use the accents (#520170, #001e5b, #04e1cb, #730393 and #022ac0) in small areas only.
- Don't set headlines in bold: the main headline has weight 400.
- Do tighten large headlines (-0.025em); leave running text at normal spacing.
- Do make buttons fully rounded.
