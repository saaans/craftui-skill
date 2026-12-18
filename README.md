# craftui skill

Design systems your AI agent can't drift from. This is the free **Starter** edition of
[craftui.design](https://craftui.design): 3 themes with AI rule files, a Shadcn UI kit, Decoration Kit presets
with hero code, and `craftui check`, packaged as an agent skill.

## Install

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
| [Obsidian Rail](https://craftui.design/themes/obsidian-rail) | Dark | Data Instrument | Construction, Grid |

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
