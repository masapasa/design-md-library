# DESIGN.md library

DESIGN.md files for 123 well-known websites. Each was measured in a real browser, so the values are the ones the page uses, not a guess from a screenshot.

[![Sixteen of the sites as cards, each in its own colors and type](preview.png)](https://stylegrab.dev/sites/)

Put one into your project and tell Claude Code, Cursor, Codex or another coding agent: “Build this page to DESIGN.md.”

```sh
curl -O https://raw.githubusercontent.com/masapasa/design-md-library/main/sites/linear-app/DESIGN.md
```

## Any other website: the skill for coding agents

```sh
npx skills add masapasa/design-md-library
```

Then ask your agent: “Make this app match https://example.com.” The skill [website-design-system](skills/website-design-system/SKILL.md) opens the page in a real browser on StyleGrab’s side, writes the same five files into your project and builds with them: roles instead of loose numbers, light and dark, a free font in place of a commercial one. At the end it tells you what it took over and what it had to work out itself.

It works in Claude Code, Codex, Cursor and every other agent that reads `SKILL.md`. You need Node.js 18, but no account, no key and no browser download: five new pages a day are free, with a free account 50 a month. Only the address of the page is sent. In Claude Code you can also install it as a plugin:

```
/plugin marketplace add masapasa/design-md-library
/plugin install website-design-system@design-md-library
```

In Gemini CLI it is an extension: `gemini extensions install https://github.com/masapasa/design-md-library`.

We asked Claude Code for the same pricing page in the style of three websites, once with the skill and once without, and measured the results in a browser on January 2, 2027:

| | The website | With the skill | Without |
|---|---|---|---|
| getkirby.com, headline | 48 px, weight 400 | 48 px, weight 400 | 64 px, weight 600 |
| getkirby.com, button | black, 39 px high, corners 4 px, monospace 14 px | the same | black, 48 px high, corners 3 px, sans-serif 16 px |
| plausible.io, headline | system font, 48 px, #161e2e | the same | Inter, 56 px, #111827 |
| plausible.io, main button | #5850ec, 58 px high, text 18 px | the same | #4f46e5, 42 px high, text 15 px |
| zed.dev | page #101115, serif headline | close | just as close, because the agent had read the style sheet itself |

That is one run each, so take it as an example, not as a statistic.

## What is in a file

- Colors by role (page, panels, text, main button, links, accents), under the site’s own variable names where it has them
- The dark or light counterpart, when the site has one (36 of 123 do)
- Fonts with their license, and a free one that looks similar when the original is not free
- Type sizes for computers and for phones
- Spacing, corner radii, shadows and the widths at which the layout changes
- Buttons, fields and cards, with what happens on hover and focus
- Text that is too weak by WCAG AA, with the smallest change that fixes it

Next to each `DESIGN.md` you find the same design as `variables.css`, `tailwind.css` (a Tailwind CSS 4 theme), `shadcn.css` (variables for shadcn/ui) and `tokens.json` (design tokens in the DTCG format).

All files pass the linter of [Google’s DESIGN.md format](https://github.com/google-labs-code/design.md) without errors. Measured on 2026-12-25.

## Your own site, or one that is missing

The files come from [StyleGrab](https://stylegrab.dev/). Paste any public address there and you get the same five files, free and without an account. In Claude, Claude Code or Cursor, add `https://stylegrab.dev/mcp` as a connector and ask for a website’s design from the chat ([how to](https://stylegrab.dev/claude/)).

A value looks wrong, or a site is missing? [Open an issue](https://github.com/masapasa/design-md-library/issues/new).

## The sites

### Developer tools

| Site | Colors | Fonts | Themes | |
|---|---|---|---|---|
| [Astro](sites/astro-build/DESIGN.md) | <img src="sites/astro-build/colors.svg" height="20" alt=""> | Obviously, Inter | dark | [preview](https://stylegrab.dev/sites/astro-build/) |
| [Cloudflare](sites/cloudflare-com/DESIGN.md) | <img src="sites/cloudflare-com/colors.svg" height="20" alt=""> | STK Bureau Sans, Apercu Mono | light and dark | [preview](https://stylegrab.dev/sites/cloudflare-com/) |
| [Cursor](sites/cursor-com/DESIGN.md) | <img src="sites/cursor-com/colors.svg" height="20" alt=""> | Cursor Gothic, Berkeley Mono | light and dark | [preview](https://stylegrab.dev/sites/cursor-com/) |
| [Datadog](sites/datadoghq-com/DESIGN.md) | <img src="sites/datadoghq-com/colors.svg" height="20" alt=""> | National | light | [preview](https://stylegrab.dev/sites/datadoghq-com/) |
| [DigitalOcean](sites/digitalocean-com/DESIGN.md) | <img src="sites/digitalocean-com/colors.svg" height="20" alt=""> | Inter, Plus Jakarta Sans | dark | [preview](https://stylegrab.dev/sites/digitalocean-com/) |
| [Docker](sites/docker-com/DESIGN.md) | <img src="sites/docker-com/colors.svg" height="20" alt=""> | GT Standard, GT Planar | light and dark | [preview](https://stylegrab.dev/sites/docker-com/) |
| [Fly.io](sites/fly-io/DESIGN.md) | <img src="sites/fly-io/colors.svg" height="20" alt=""> | Fricolage Grotesque, Mackinac | light | [preview](https://stylegrab.dev/sites/fly-io/) |
| [GitHub](sites/github-com/DESIGN.md) | <img src="sites/github-com/colors.svg" height="20" alt=""> | Mona Sans, Mona Sans Mono | light | [preview](https://stylegrab.dev/sites/github-com/) |
| [GitLab](sites/gitlab-com/DESIGN.md) | <img src="sites/gitlab-com/colors.svg" height="20" alt=""> | GitLab Sans, GitLab Mono | light | [preview](https://stylegrab.dev/sites/gitlab-com/) |
| [Grafana](sites/grafana-com/DESIGN.md) | <img src="sites/grafana-com/colors.svg" height="20" alt=""> | Inter, Poppins | light | [preview](https://stylegrab.dev/sites/grafana-com/) |
| [Heroku](sites/heroku-com/DESIGN.md) | <img src="sites/heroku-com/colors.svg" height="20" alt=""> | Salesforce Sans, ITC Avant Garde | light | [preview](https://stylegrab.dev/sites/heroku-com/) |
| [JetBrains](sites/jetbrains-com/DESIGN.md) | <img src="sites/jetbrains-com/colors.svg" height="20" alt=""> | JetBrains Sans | dark | [preview](https://stylegrab.dev/sites/jetbrains-com/) |
| [MDN](sites/developer-mozilla-org/DESIGN.md) | <img src="sites/developer-mozilla-org/colors.svg" height="20" alt=""> | Inter | light and dark | [preview](https://stylegrab.dev/sites/developer-mozilla-org/) |
| [MongoDB](sites/mongodb-com/DESIGN.md) | <img src="sites/mongodb-com/colors.svg" height="20" alt=""> | Söhne, MongoDB Value Serif | light | [preview](https://stylegrab.dev/sites/mongodb-com/) |
| [Neon](sites/neon-com/DESIGN.md) | <img src="sites/neon-com/colors.svg" height="20" alt=""> | Inter, Geist Mono | dark | [preview](https://stylegrab.dev/sites/neon-com/) |
| [Netlify](sites/netlify-com/DESIGN.md) | <img src="sites/netlify-com/colors.svg" height="20" alt=""> | IBM Plex Mono | light and dark | [preview](https://stylegrab.dev/sites/netlify-com/) |
| [Next.js](sites/nextjs-org/DESIGN.md) | <img src="sites/nextjs-org/colors.svg" height="20" alt=""> | Geist | light and dark | [preview](https://stylegrab.dev/sites/nextjs-org/) |
| [PlanetScale](sites/planetscale-com/DESIGN.md) | <img src="sites/planetscale-com/colors.svg" height="20" alt=""> | system font | light and dark | [preview](https://stylegrab.dev/sites/planetscale-com/) |
| [Postman](sites/postman-com/DESIGN.md) | <img src="sites/postman-com/colors.svg" height="20" alt=""> | Inter, IBM Plex Mono | dark | [preview](https://stylegrab.dev/sites/postman-com/) |
| [Prisma](sites/prisma-io/DESIGN.md) | <img src="sites/prisma-io/colors.svg" height="20" alt=""> | Inter, Sora | light and dark | [preview](https://stylegrab.dev/sites/prisma-io/) |
| [Railway](sites/railway-com/DESIGN.md) | <img src="sites/railway-com/colors.svg" height="20" alt=""> | Inter | dark | [preview](https://stylegrab.dev/sites/railway-com/) |
| [Raycast](sites/raycast-com/DESIGN.md) | <img src="sites/raycast-com/colors.svg" height="20" alt=""> | Inter, SF Pro Text | dark | [preview](https://stylegrab.dev/sites/raycast-com/) |
| [React](sites/react-dev/DESIGN.md) | <img src="sites/react-dev/colors.svg" height="20" alt=""> | Optimistic Text, Source Code Pro | light and dark | [preview](https://stylegrab.dev/sites/react-dev/) |
| [Redis](sites/redis-io/DESIGN.md) | <img src="sites/redis-io/colors.svg" height="20" alt=""> | Space Grotesk, Space Mono | dark | [preview](https://stylegrab.dev/sites/redis-io/) |
| [Render](sites/render-com/DESIGN.md) | <img src="sites/render-com/colors.svg" height="20" alt=""> | PP Neue Montreal, PP Neue Montreal Mono | light and dark | [preview](https://stylegrab.dev/sites/render-com/) |
| [Replit](sites/replit-com/DESIGN.md) | <img src="sites/replit-com/colors.svg" height="20" alt=""> | ABC Diatype, ABC Diatype Mono | light | [preview](https://stylegrab.dev/sites/replit-com/) |
| [Resend](sites/resend-com/DESIGN.md) | <img src="sites/resend-com/colors.svg" height="20" alt=""> | Inter, Commit Mono | dark | [preview](https://stylegrab.dev/sites/resend-com/) |
| [Sentry](sites/sentry-io/DESIGN.md) | <img src="sites/sentry-io/colors.svg" height="20" alt=""> | Rubik, Wonky Chonk | light and dark | [preview](https://stylegrab.dev/sites/sentry-io/) |
| [shadcn/ui](sites/ui-shadcn-com/DESIGN.md) | <img src="sites/ui-shadcn-com/colors.svg" height="20" alt=""> | Geist | light and dark | [preview](https://stylegrab.dev/sites/ui-shadcn-com/) |
| [Supabase](sites/supabase-com/DESIGN.md) | <img src="sites/supabase-com/colors.svg" height="20" alt=""> | Inter, Manrope | light and dark | [preview](https://stylegrab.dev/sites/supabase-com/) |
| [Svelte](sites/svelte-dev/DESIGN.md) | <img src="sites/svelte-dev/colors.svg" height="20" alt=""> | Georgia, Fira Sans | light and dark | [preview](https://stylegrab.dev/sites/svelte-dev/) |
| [Tailwind CSS](sites/tailwindcss-com/DESIGN.md) | <img src="sites/tailwindcss-com/colors.svg" height="20" alt=""> | Inter, IBM Plex Mono | light and dark | [preview](https://stylegrab.dev/sites/tailwindcss-com/) |
| [Vercel](sites/vercel-com/DESIGN.md) | <img src="sites/vercel-com/colors.svg" height="20" alt=""> | Geist, Geist Mono | light and dark | [preview](https://stylegrab.dev/sites/vercel-com/) |
| [Vue.js](sites/vuejs-org/DESIGN.md) | <img src="sites/vuejs-org/colors.svg" height="20" alt=""> | Inter | light and dark | [preview](https://stylegrab.dev/sites/vuejs-org/) |
| [Warp](sites/warp-dev/DESIGN.md) | <img src="sites/warp-dev/colors.svg" height="20" alt=""> | Azeret Semi Mono, Matter | light | [preview](https://stylegrab.dev/sites/warp-dev/) |
| [Zed](sites/zed-dev/DESIGN.md) | <img src="sites/zed-dev/colors.svg" height="20" alt=""> | IBM Plex Sans, Writer | light and dark | [preview](https://stylegrab.dev/sites/zed-dev/) |

### AI

| Site | Colors | Fonts | Themes | |
|---|---|---|---|---|
| [Anthropic](sites/anthropic-com/DESIGN.md) | <img src="sites/anthropic-com/colors.svg" height="20" alt=""> | Anthropic Sans, Anthropic Serif | light | [preview](https://stylegrab.dev/sites/anthropic-com/) |
| [Claude](sites/claude-com/DESIGN.md) | <img src="sites/claude-com/colors.svg" height="20" alt=""> | Anthropic Sans, Anthropic Serif | light and dark | [preview](https://stylegrab.dev/sites/claude-com/) |
| [Cohere](sites/cohere-com/DESIGN.md) | <img src="sites/cohere-com/colors.svg" height="20" alt=""> | Unica77, Cohere Mono | light | [preview](https://stylegrab.dev/sites/cohere-com/) |
| [Hugging Face](sites/huggingface-co/DESIGN.md) | <img src="sites/huggingface-co/colors.svg" height="20" alt=""> | Source Sans 3, IBM Plex Mono | light and dark | [preview](https://stylegrab.dev/sites/huggingface-co/) |
| [Lovable](sites/lovable-dev/DESIGN.md) | <img src="sites/lovable-dev/colors.svg" height="20" alt=""> | Camera Plain | light | [preview](https://stylegrab.dev/sites/lovable-dev/) |
| [Mistral](sites/mistral-ai/DESIGN.md) | <img src="sites/mistral-ai/colors.svg" height="20" alt=""> | ALT Mistral, Inter | light and dark | [preview](https://stylegrab.dev/sites/mistral-ai/) |
| [OpenAI](sites/openai-com/DESIGN.md) | <img src="sites/openai-com/colors.svg" height="20" alt=""> | OpenAI Sans | light and dark | [preview](https://stylegrab.dev/sites/openai-com/) |
| [Perplexity](sites/perplexity-ai/DESIGN.md) | <img src="sites/perplexity-ai/colors.svg" height="20" alt=""> | Pplx Sans | light and dark | [preview](https://stylegrab.dev/sites/perplexity-ai/) |

### Design

| Site | Colors | Fonts | Themes | |
|---|---|---|---|---|
| [Behance](sites/behance-net/DESIGN.md) | <img src="sites/behance-net/colors.svg" height="20" alt=""> | Acumin Pro, Adobe Clean | light | [preview](https://stylegrab.dev/sites/behance-net/) |
| [Dribbble](sites/dribbble-com/DESIGN.md) | <img src="sites/dribbble-com/colors.svg" height="20" alt=""> | Mona Sans | light | [preview](https://stylegrab.dev/sites/dribbble-com/) |
| [Figma](sites/figma-com/DESIGN.md) | <img src="sites/figma-com/colors.svg" height="20" alt=""> | Figma Sans, Figma Mono | light and dark | [preview](https://stylegrab.dev/sites/figma-com/) |
| [Framer](sites/framer-com/DESIGN.md) | <img src="sites/framer-com/colors.svg" height="20" alt=""> | Inter, Input Mono | dark | [preview](https://stylegrab.dev/sites/framer-com/) |
| [Ghost](sites/ghost-org/DESIGN.md) | <img src="sites/ghost-org/colors.svg" height="20" alt=""> | Inter | light | [preview](https://stylegrab.dev/sites/ghost-org/) |
| [Miro](sites/miro-com/DESIGN.md) | <img src="sites/miro-com/colors.svg" height="20" alt=""> | Roobert, Noto Sans | light | [preview](https://stylegrab.dev/sites/miro-com/) |
| [Penpot](sites/penpot-app/DESIGN.md) | <img src="sites/penpot-app/colors.svg" height="20" alt=""> | Work Sans | light | [preview](https://stylegrab.dev/sites/penpot-app/) |
| [Sketch](sites/sketch-com/DESIGN.md) | <img src="sites/sketch-com/colors.svg" height="20" alt=""> | Inter, Reckless | light | [preview](https://stylegrab.dev/sites/sketch-com/) |
| [Squarespace](sites/squarespace-com/DESIGN.md) | <img src="sites/squarespace-com/colors.svg" height="20" alt=""> | Clarkson | dark | [preview](https://stylegrab.dev/sites/squarespace-com/) |
| [Webflow](sites/webflow-com/DESIGN.md) | <img src="sites/webflow-com/colors.svg" height="20" alt=""> | WF Visual Sans | light and dark | [preview](https://stylegrab.dev/sites/webflow-com/) |
| [Wix](sites/wix-com/DESIGN.md) | <img src="sites/wix-com/colors.svg" height="20" alt=""> | Wix Madefor Text, Wix Madefor Display | light | [preview](https://stylegrab.dev/sites/wix-com/) |
| [WordPress.com](sites/wordpress-com/DESIGN.md) | <img src="sites/wordpress-com/colors.svg" height="20" alt=""> | Inter, Recoleta | light | [preview](https://stylegrab.dev/sites/wordpress-com/) |

### Work

| Site | Colors | Fonts | Themes | |
|---|---|---|---|---|
| [Airtable](sites/airtable-com/DESIGN.md) | <img src="sites/airtable-com/colors.svg" height="20" alt=""> | Archivo | light | [preview](https://stylegrab.dev/sites/airtable-com/) |
| [Asana](sites/asana-com/DESIGN.md) | <img src="sites/asana-com/colors.svg" height="20" alt=""> | TWK Lausanne | light | [preview](https://stylegrab.dev/sites/asana-com/) |
| [Atlassian](sites/atlassian-com/DESIGN.md) | <img src="sites/atlassian-com/colors.svg" height="20" alt=""> | Charlie Text, Charlie Display | light | [preview](https://stylegrab.dev/sites/atlassian-com/) |
| [Calendly](sites/calendly-com/DESIGN.md) | <img src="sites/calendly-com/colors.svg" height="20" alt=""> | Geist, Calendly Sans | light and dark | [preview](https://stylegrab.dev/sites/calendly-com/) |
| [ClickUp](sites/clickup-com/DESIGN.md) | <img src="sites/clickup-com/colors.svg" height="20" alt=""> | Inter, Plus Jakarta Sans | light | [preview](https://stylegrab.dev/sites/clickup-com/) |
| [Dropbox](sites/dropbox-com/DESIGN.md) | <img src="sites/dropbox-com/colors.svg" height="20" alt=""> | Atlas Grotesk, Sharp Grotesk | light | [preview](https://stylegrab.dev/sites/dropbox-com/) |
| [Evernote](sites/evernote-com/DESIGN.md) | <img src="sites/evernote-com/colors.svg" height="20" alt=""> | Figtree, Inter | light and dark | [preview](https://stylegrab.dev/sites/evernote-com/) |
| [Grammarly](sites/grammarly-com/DESIGN.md) | <img src="sites/grammarly-com/colors.svg" height="20" alt=""> | Glyph, Matter | light | [preview](https://stylegrab.dev/sites/grammarly-com/) |
| [HubSpot](sites/hubspot-com/DESIGN.md) | <img src="sites/hubspot-com/colors.svg" height="20" alt=""> | HubSpot Sans, HubSpot Serif | light | [preview](https://stylegrab.dev/sites/hubspot-com/) |
| [Intercom](sites/intercom-com/DESIGN.md) | <img src="sites/intercom-com/colors.svg" height="20" alt=""> | Saans, Serrif | light | [preview](https://stylegrab.dev/sites/intercom-com/) |
| [Linear](sites/linear-app/DESIGN.md) | <img src="sites/linear-app/colors.svg" height="20" alt=""> | Inter | dark | [preview](https://stylegrab.dev/sites/linear-app/) |
| [Loom](sites/loom-com/DESIGN.md) | <img src="sites/loom-com/colors.svg" height="20" alt=""> | Charlie Text, Charlie Display | light | [preview](https://stylegrab.dev/sites/loom-com/) |
| [Mailchimp](sites/mailchimp-com/DESIGN.md) | <img src="sites/mailchimp-com/colors.svg" height="20" alt=""> | Tally, Means | light | [preview](https://stylegrab.dev/sites/mailchimp-com/) |
| [monday.com](sites/monday-com/DESIGN.md) | <img src="sites/monday-com/colors.svg" height="20" alt=""> | Poppins | light | [preview](https://stylegrab.dev/sites/monday-com/) |
| [Notion](sites/notion-com/DESIGN.md) | <img src="sites/notion-com/colors.svg" height="20" alt=""> | Die Grotesk, IA Writer Mono | light | [preview](https://stylegrab.dev/sites/notion-com/) |
| [Salesforce](sites/salesforce-com/DESIGN.md) | <img src="sites/salesforce-com/colors.svg" height="20" alt=""> | Salesforce Sans, ITC Avant Garde | light | [preview](https://stylegrab.dev/sites/salesforce-com/) |
| [Slack](sites/slack-com/DESIGN.md) | <img src="sites/slack-com/colors.svg" height="20" alt=""> | Salesforce Sans, ITC Avant Garde | light | [preview](https://stylegrab.dev/sites/slack-com/) |
| [Superhuman](sites/superhuman-com/DESIGN.md) | <img src="sites/superhuman-com/colors.svg" height="20" alt=""> | Super Sans | light and dark | [preview](https://stylegrab.dev/sites/superhuman-com/) |
| [Todoist](sites/todoist-com/DESIGN.md) | <img src="sites/todoist-com/colors.svg" height="20" alt=""> | Inter, Graphik | light | [preview](https://stylegrab.dev/sites/todoist-com/) |
| [Trello](sites/trello-com/DESIGN.md) | <img src="sites/trello-com/colors.svg" height="20" alt=""> | Charlie Text, Charlie Display | light | [preview](https://stylegrab.dev/sites/trello-com/) |
| [Typeform](sites/typeform-com/DESIGN.md) | <img src="sites/typeform-com/colors.svg" height="20" alt=""> | TWK Lausanne, Tobias | light and dark | [preview](https://stylegrab.dev/sites/typeform-com/) |
| [Zendesk](sites/zendesk-com/DESIGN.md) | <img src="sites/zendesk-com/colors.svg" height="20" alt=""> | Vanilla Sans | light | [preview](https://stylegrab.dev/sites/zendesk-com/) |
| [Zoom](sites/zoom-com/DESIGN.md) | <img src="sites/zoom-com/colors.svg" height="20" alt=""> | Inter, Newsreader | light | [preview](https://stylegrab.dev/sites/zoom-com/) |

### Money

| Site | Colors | Fonts | Themes | |
|---|---|---|---|---|
| [Adyen](sites/adyen-com/DESIGN.md) | <img src="sites/adyen-com/colors.svg" height="20" alt=""> | Adyen, Adyen Mono | light | [preview](https://stylegrab.dev/sites/adyen-com/) |
| [Brex](sites/brex-com/DESIGN.md) | <img src="sites/brex-com/colors.svg" height="20" alt=""> | Inter, Flecha | light | [preview](https://stylegrab.dev/sites/brex-com/) |
| [Coinbase](sites/coinbase-com/DESIGN.md) | <img src="sites/coinbase-com/colors.svg" height="20" alt=""> | Coinbase Text, Coinbase Sans | light | [preview](https://stylegrab.dev/sites/coinbase-com/) |
| [Deel](sites/deel-com/DESIGN.md) | <img src="sites/deel-com/colors.svg" height="20" alt=""> | Inter, Bagoss Condensed | light | [preview](https://stylegrab.dev/sites/deel-com/) |
| [Gusto](sites/gusto-com/DESIGN.md) | <img src="sites/gusto-com/colors.svg" height="20" alt=""> | Matter, Boogy Brut | light | [preview](https://stylegrab.dev/sites/gusto-com/) |
| [Klarna](sites/klarna-com/DESIGN.md) | <img src="sites/klarna-com/colors.svg" height="20" alt=""> | Klarna Text, Klarna Title | light | [preview](https://stylegrab.dev/sites/klarna-com/) |
| [Mercury](sites/mercury-com/DESIGN.md) | <img src="sites/mercury-com/colors.svg" height="20" alt=""> | Arcadia, Arcadia Display | light | [preview](https://stylegrab.dev/sites/mercury-com/) |
| [N26](sites/n26-com/DESIGN.md) | <img src="sites/n26-com/colors.svg" height="20" alt=""> | N26, N26 Extended | dark | [preview](https://stylegrab.dev/sites/n26-com/) |
| [Ramp](sites/ramp-com/DESIGN.md) | <img src="sites/ramp-com/colors.svg" height="20" alt=""> | TWK Lausanne | light | [preview](https://stylegrab.dev/sites/ramp-com/) |
| [Revolut](sites/revolut-com/DESIGN.md) | <img src="sites/revolut-com/colors.svg" height="20" alt=""> | Inter, Aeonik | light and dark | [preview](https://stylegrab.dev/sites/revolut-com/) |
| [Robinhood](sites/robinhood-com/DESIGN.md) | <img src="sites/robinhood-com/colors.svg" height="20" alt=""> | Phonic, Martina Plantijn | light | [preview](https://stylegrab.dev/sites/robinhood-com/) |
| [Square](sites/squareup-com/DESIGN.md) | <img src="sites/squareup-com/colors.svg" height="20" alt=""> | Cash Sans, Square Sans Text | light | [preview](https://stylegrab.dev/sites/squareup-com/) |
| [Stripe](sites/stripe-com/DESIGN.md) | <img src="sites/stripe-com/colors.svg" height="20" alt=""> | Söhne | light | [preview](https://stylegrab.dev/sites/stripe-com/) |
| [Wise](sites/wise-com/DESIGN.md) | <img src="sites/wise-com/colors.svg" height="20" alt=""> | Inter, Wise Sans | light | [preview](https://stylegrab.dev/sites/wise-com/) |

### Shops and travel

| Site | Colors | Fonts | Themes | |
|---|---|---|---|---|
| [Airbnb](sites/airbnb-com/DESIGN.md) | <img src="sites/airbnb-com/colors.svg" height="20" alt=""> | Airbnb Cereal | light | [preview](https://stylegrab.dev/sites/airbnb-com/) |
| [Apple](sites/apple-com/DESIGN.md) | <img src="sites/apple-com/colors.svg" height="20" alt=""> | SF Pro Text, SF Pro Display | light | [preview](https://stylegrab.dev/sites/apple-com/) |
| [Booking.com](sites/booking-com/DESIGN.md) | <img src="sites/booking-com/colors.svg" height="20" alt=""> | Avenir Next | light | [preview](https://stylegrab.dev/sites/booking-com/) |
| [IKEA](sites/ikea-com/DESIGN.md) | <img src="sites/ikea-com/colors.svg" height="20" alt=""> | Noto IKEA | light | [preview](https://stylegrab.dev/sites/ikea-com/) |
| [LEGO](sites/lego-com/DESIGN.md) | <img src="sites/lego-com/colors.svg" height="20" alt=""> | Cera Pro | light | [preview](https://stylegrab.dev/sites/lego-com/) |
| [Nike](sites/nike-com/DESIGN.md) | <img src="sites/nike-com/colors.svg" height="20" alt=""> | Helvetica Now Text, Helvetica Now Display | light | [preview](https://stylegrab.dev/sites/nike-com/) |
| [Patagonia](sites/patagonia-com/DESIGN.md) | <img src="sites/patagonia-com/colors.svg" height="20" alt=""> | Avenir Next | light | [preview](https://stylegrab.dev/sites/patagonia-com/) |
| [Shopify](sites/shopify-com/DESIGN.md) | <img src="sites/shopify-com/colors.svg" height="20" alt=""> | Inter | dark | [preview](https://stylegrab.dev/sites/shopify-com/) |
| [Uber](sites/uber-com/DESIGN.md) | <img src="sites/uber-com/colors.svg" height="20" alt=""> | Uber Move Text, Uber Move | light | [preview](https://stylegrab.dev/sites/uber-com/) |

### Everyday

| Site | Colors | Fonts | Themes | |
|---|---|---|---|---|
| [Discord](sites/discord-com/DESIGN.md) | <img src="sites/discord-com/colors.svg" height="20" alt=""> | Abcgintodiscord, Abcgintodiscordnord | dark | [preview](https://stylegrab.dev/sites/discord-com/) |
| [Duolingo](sites/duolingo-com/DESIGN.md) | <img src="sites/duolingo-com/colors.svg" height="20" alt=""> | Duolingo Sans, Feather | light | [preview](https://stylegrab.dev/sites/duolingo-com/) |
| [Headspace](sites/headspace-com/DESIGN.md) | <img src="sites/headspace-com/colors.svg" height="20" alt=""> | Apercu | light | [preview](https://stylegrab.dev/sites/headspace-com/) |
| [Signal](sites/signal-org/DESIGN.md) | <img src="sites/signal-org/colors.svg" height="20" alt=""> | Inter | light | [preview](https://stylegrab.dev/sites/signal-org/) |
| [Spotify](sites/spotify-com/DESIGN.md) | <img src="sites/spotify-com/colors.svg" height="20" alt=""> | Spotify Mix UI, Spotify Mix UI Title | dark | [preview](https://stylegrab.dev/sites/spotify-com/) |
| [Strava](sites/strava-com/DESIGN.md) | <img src="sites/strava-com/colors.svg" height="20" alt=""> | Boathouse | light | [preview](https://stylegrab.dev/sites/strava-com/) |
| [Telegram](sites/telegram-org/DESIGN.md) | <img src="sites/telegram-org/colors.svg" height="20" alt=""> | system font | light and dark | [preview](https://stylegrab.dev/sites/telegram-org/) |
| [Twitch](sites/twitch-tv/DESIGN.md) | <img src="sites/twitch-tv/colors.svg" height="20" alt=""> | Inter, Roobert | light | [preview](https://stylegrab.dev/sites/twitch-tv/) |
| [WhatsApp](sites/whatsapp-com/DESIGN.md) | <img src="sites/whatsapp-com/colors.svg" height="20" alt=""> | WhatsApp Sans | light | [preview](https://stylegrab.dev/sites/whatsapp-com/) |

### News and knowledge

| Site | Colors | Fonts | Themes | |
|---|---|---|---|---|
| [BBC](sites/bbc-com/DESIGN.md) | <img src="sites/bbc-com/colors.svg" height="20" alt=""> | BBC Reith Serif, BBC Reith Sans | light | [preview](https://stylegrab.dev/sites/bbc-com/) |
| [Coursera](sites/coursera-org/DESIGN.md) | <img src="sites/coursera-org/colors.svg" height="20" alt=""> | Source Sans 3 | light and dark | [preview](https://stylegrab.dev/sites/coursera-org/) |
| [DER SPIEGEL](sites/spiegel-de/DESIGN.md) | <img src="sites/spiegel-de/colors.svg" height="20" alt=""> | Spiegel Sans UI, Spiegel Slab Cd UI | light and dark | [preview](https://stylegrab.dev/sites/spiegel-de/) |
| [GOV.UK](sites/gov-uk/DESIGN.md) | <img src="sites/gov-uk/colors.svg" height="20" alt=""> | GDS Transport | light | [preview](https://stylegrab.dev/sites/gov-uk/) |
| [Khan Academy](sites/khanacademy-org/DESIGN.md) | <img src="sites/khanacademy-org/colors.svg" height="20" alt=""> | Plus Jakarta Sans | light | [preview](https://stylegrab.dev/sites/khanacademy-org/) |
| [Medium](sites/medium-com/DESIGN.md) | <img src="sites/medium-com/colors.svg" height="20" alt=""> | Söhne, GT Super | light and dark | [preview](https://stylegrab.dev/sites/medium-com/) |
| [NASA](sites/nasa-gov/DESIGN.md) | <img src="sites/nasa-gov/colors.svg" height="20" alt=""> | Public Sans, Inter | light | [preview](https://stylegrab.dev/sites/nasa-gov/) |
| [Substack](sites/substack-com/DESIGN.md) | <img src="sites/substack-com/colors.svg" height="20" alt=""> | Apple System Ui Serif, Cahuenga | light and dark | [preview](https://stylegrab.dev/sites/substack-com/) |
| [The Guardian](sites/theguardian-com/DESIGN.md) | <img src="sites/theguardian-com/colors.svg" height="20" alt=""> | GH Guardian Headline, Guardian Text Sans | light | [preview](https://stylegrab.dev/sites/theguardian-com/) |
| [The Verge](sites/theverge-com/DESIGN.md) | <img src="sites/theverge-com/colors.svg" height="20" alt=""> | Fk Standard, Poly Sans | light | [preview](https://stylegrab.dev/sites/theverge-com/) |
| [Wikipedia](sites/wikipedia-org/DESIGN.md) | <img src="sites/wikipedia-org/colors.svg" height="20" alt=""> | Georgia | light and dark | [preview](https://stylegrab.dev/sites/wikipedia-org/) |
| [WIRED](sites/wired-com/DESIGN.md) | <img src="sites/wired-com/colors.svg" height="20" alt=""> | Breve Text, Apercu | light | [preview](https://stylegrab.dev/sites/wired-com/) |

## Names and rights

The names and designs belong to their owners. None of these companies is connected with this collection or has checked it. Only pages whose robots.txt allows it were visited. Use the files to learn how a design is built and to work on your own; don’t pass a copy off as the original. If one of the sites is yours and you want it taken off, open an issue.

The files in this repository are free to use under the [MIT license](LICENSE).
