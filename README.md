<div align="center">

<a href="https://craftui.design">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/brand/craftui-logo-dark.svg" />
    <img src="assets/brand/craftui-logo-light.svg" width="248" height="40" alt="craftui.design" />
  </picture>
</a>

# craftui skill

Design systems your AI agent can't drift from.

<a href="https://craftui.design"><img src="https://img.shields.io/badge/website-craftui.design-24292f?style=flat" alt="craftui.design" /></a>
<a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-24292f?style=flat&amp;logo=github&amp;logoColor=white" alt="MIT License" /></a>
<a href="https://craftui.design/changelog"><img src="https://img.shields.io/badge/changelog-view-24292f?style=flat" alt="Changelog" /></a>

<br /><br />

<a href="https://craftui.design"><img src="assets/showcase/banner.webp" width="100%" alt="A wall of 20 landing pages, each built from a different craftui theme" /></a>

</div>

The free **Starter** edition of [craftui.design](https://craftui.design): 3 themes with AI rule files, a Shadcn UI
kit, Decoration Kit presets with hero code, and `craftui check`, packaged as an agent skill.

## Made with craftui themes

Six of 20 sample landing pages, each built header to footer from one craftui theme and its rule pack.
Same rules, different niche every time.

<p align="center">
  <img src="assets/showcase/nightfall.webp" width="49%" alt="Nightfall, a music festival page in the Ember Poster theme" />
  <img src="assets/showcase/casa-lucia.webp" width="49%" alt="Casa Lucia, a trattoria page in the Bistro Table theme" /><br />
  <img src="assets/showcase/pingwell.webp" width="49%" alt="Pingwell, an API monitoring page in the Signal Lattice theme" />
  <img src="assets/showcase/commons-club.webp" width="49%" alt="Commons Club, a coworking page in the Clubhouse Social theme" /><br />
  <img src="assets/showcase/quiet-valley.webp" width="49%" alt="Quiet Valley, a retreat page in the Sunlit Retreat theme" />
  <img src="assets/showcase/arc-and-line.webp" width="49%" alt="Arc and Line, an architecture studio page in the Eggshell Studio theme" /><br />
</p>

<p align="center"><b>Ember Poster</b> · <b>Bistro Table</b> · <b>Signal Lattice</b> · <b>Clubhouse Social</b> · <b>Sunlit Retreat</b> · <b>Eggshell Studio</b></p>

<sub>Eggshell Studio is one of the 3 themes in this free starter. The other themes are part of <a href="https://craftui.design">All-Access</a>. Brands, people and numbers on these pages are invented samples.</sub>

## Decoration presets

Hero + closing CTA reference code ships for every preset below. Your agent picks the one that
fits the brief, then swaps in your copy, product screen and photos.

<p align="center">
  <img src="assets/presets/gallery-wall-studio.webp" width="49%" alt="Studio preset on Gallery Wall: Photographer, hotel, food, property: the photo is the product." />
  <img src="assets/presets/gallery-wall-catalog.webp" width="49%" alt="Catalog preset on Gallery Wall: Studio, editorial or premium tool that needs structure without colour." /><br />
  <img src="assets/presets/eggshell-studio-grid.webp" width="49%" alt="Grid preset on Eggshell Studio: Product that sells precision." />
  <img src="assets/presets/eggshell-studio-people.webp" width="49%" alt="People preset on Eggshell Studio: Service where people are part of the value; needs a real photo." /><br />
  <img src="assets/presets/obsidian-rail-grid.webp" width="49%" alt="Grid preset on Obsidian Rail: Product that sells precision." />
  <img src="assets/presets/obsidian-rail-notify.webp" width="49%" alt="Notify preset on Obsidian Rail: Product that alerts or reaches the user on their phone." /><br />
</p>

<p align="center"><b>Gallery Wall</b>: Studio · Catalog &nbsp;|&nbsp; <b>Eggshell Studio</b>: Grid · People &nbsp;|&nbsp; <b>Obsidian Rail</b>: Grid · Notify</p>

<sub>Rendered from the preset files in this repo with sample copy. People and place photos are samples; replace them before launch.</sub>

## Quick Start (Runnable Free Starter)

Run the **Obsidian Rail + Pulse Metrics** Next.js + Tailwind CSS v4 + shadcn/ui starter locally in 2 minutes (full walkthrough at [craftui.design/start](https://craftui.design/start)):

```sh
npx degit saaans/craftui-skill/starter my-app && cd my-app && npm install && npm run dev
```

Then ask your AI agent (Claude Code, Cursor, Codex, or Antigravity) to add a `/billing` page linked from the sidebar and run `npm run check:slop`.

## Install the Skill Only

**npx (Claude Code, Codex, Cursor and other agents that read skills)**

```sh
npx skills add https://github.com/saaans/craftui-skill --skill craftui
```

**Claude Code plugin**

```
/plugin marketplace add saaans/craftui-skill
/plugin install craftui@craftui
```

**git clone** (`git pull` updates it)

```sh
git clone https://github.com/saaans/craftui-skill.git
cd craftui-skill && ./install.sh   # --codex or --all-agents for other agents
```

**Just the files:** copy `skills/craftui/themes/<theme>/CLAUDE.md` (or `.cursorrules`) into your
project root, or use Download Pack on any theme page at [craftui.design](https://craftui.design).

## Use

Ask your agent for a page, for example *"Build a landing page for my invoicing app with craftui"*.
It picks a theme from the brief, reads that theme's rules, installs the tokens and UI kit,
starts the hero from a Decoration Kit preset and runs `craftui check` before it finishes.

## What's inside

| Theme | Mode | Layout family | Presets |
|---|---|---|---|
| [Gallery Wall](https://craftui.design/themes/gallery-wall) | Light | Gallery Minimal | Studio, Catalog |
| [Eggshell Studio](https://craftui.design/themes/eggshell-studio) | Light | Swiss International | Grid, People |
| [Obsidian Rail](https://craftui.design/themes/obsidian-rail) | Dark | Data Instrument | Grid, Notify |

- `starter/`: runnable Next.js 16 + Tailwind CSS v4 + shadcn/ui starter (Obsidian Rail + Pulse Metrics + Account & Billing Shell)
- `skills/craftui/themes/<theme>/`: `CLAUDE.md`, `.cursorrules`, `style-guide.md`, `globals.css`, `craftui-theme.ts`, `presets/*.tsx`
- `skills/craftui/ui-kit/`: the Shadcn primitives and helpers every craftui block imports
- `skills/craftui/scripts/craftui-check.mjs`: finds generic AI patterns in your code

## All-Access

The [All-Access pass](https://craftui.design/#pricing) adds 27 more themes across 8 layout families, every
Decoration Kit preset, 130 Shadcn blocks with Copy Code, 8 templates and 10 UX flows. One-time
payment, unlimited commercial projects.

Changelog: [craftui.design/changelog](https://craftui.design/changelog)

---

Generated from craftui.design v1.0.0. Content in this repository is MIT licensed.
