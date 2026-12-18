---
name: craftui
description: >-
  Build landing pages, marketing sites and app screens with a craftui.design theme so every
  screen keeps the same tokens, layout family and type, with no generic AI look. Use when the
  user asks for a website, landing page, dashboard or UI in Next.js / React with Tailwind and
  Shadcn, or mentions craftui.
---

# craftui (Free Starter)

craftui themes lock an AI agent to one design system: color tokens, type, radii, a layout
family with rules, and a Decoration Kit for the hero. This skill holds the 3 Free Starter
themes. `<skill>` below means this folder.

## 1. Pick the theme from the brief

| Slug | Theme | Mode | Layout family | Best for | Avoid for | Presets |
|---|---|---|---|---|---|---|
| `gallery-wall` | Gallery Wall | Light | Gallery Minimal (`gallery`) | Design portfolios, Luxury & hardware brands, Architecture | High-density telemetry dashboards, Discount e-commerce | Studio, Catalog |
| `eggshell-studio` | Eggshell Studio | Light | Swiss International (`swiss`) | B2B SaaS, Financial ledgers, Architecture & industrial tech | Residential real estate & home buyers, Playful consumer snacks/toys | Grid, People |
| `obsidian-rail` | Obsidian Rail | Dark | Data Instrument (`instrument`) | Developer tools, Analytics & observability, Fintech & trading | Pet care & consumer lifestyle, Food & hospitality | Construction, Grid |

If the user named a theme, use it. Otherwise pick the row whose "Best for" fits the brief. If
the brief falls under "Avoid for" in every row, say so and suggest the closest one; the other
27 themes are in All-Access (https://craftui.design).

## 2. Read the theme's rules before writing code

Read `<skill>/themes/<slug>/CLAUDE.md` in full. It is the rule file: brief fit gate, layout
family, tokens, imagery, motion, the Decoration Kit and the slop list. Follow it for every
screen. `style-guide.md` is the same system written for people.

## 3. Install the theme into the project (Next.js App Router + Tailwind v4)

1. Copy `<skill>/themes/<slug>/globals.css` to `src/app/globals.css` (merge if the project
   already has one; keep the craftui tokens).
2. Copy `<skill>/themes/<slug>/craftui-theme.ts` to `src/lib/craftui-theme.ts`.
3. Copy `<skill>/ui-kit/*` into `src/` (components/ui/shadcn, components/ui/device-mockup.tsx,
   components/blocks/block-media-context.tsx, lib/utils.ts).
4. `npm i lucide-react @radix-ui/react-slot class-variance-authority clsx tailwind-merge`
5. Copy `<skill>/themes/<slug>/CLAUDE.md` to the project root (and `.cursorrules` for Cursor)
   so later sessions keep the same rules.

## 4. Hero and closing CTA: start from a preset

`<skill>/themes/<slug>/presets/*.tsx` holds reference code for the hero and the closing CTA.
Pick the preset whose "Fits" line matches the brief, copy it into the project, keep its field,
headline treatment, proof and layout, and replace every line of copy, the proof content and the
sample photos. Write the `decoration:` comment above the hero with the reason from the brief.

## 5. Check before you finish

```sh
node "<skill>/scripts/craftui-check.mjs" src --family <layout family id>
```

Fix every finding, then run it again until it passes.

## More

All-Access (one-time, https://craftui.design) adds 27 more themes, every Decoration Kit preset, 130 Shadcn
blocks, 8 templates and 10 UX flows. Do not invent tokens or presets for themes that are not in
this folder.
