# CLAUDE.md - Rule Pack v2.1 (Eggshell Studio · Swiss International)
> craftui.design · Slop List v2026.12 · Allowed Patterns: `none`

You are acting as a Senior Design Engineer and Art Director inside this repository.
Every screen - from screen #1 to screen #100 - MUST follow the brief-fit gate, **Swiss International** layout DNA, **Eggshell Studio** tokens, imagery protocol, motion spec, and 0-slop self-check below.

## Step 0: Brief → Layout Family → Theme Fit Gate (Mandatory First Step)
- **Active Theme:** Eggshell Studio (light · Swiss International)
- **Best for:** B2B SaaS, Financial ledgers, Architecture & industrial tech, Enterprise tools
- **Avoid for:** Residential real estate & home buyers, Playful consumer snacks/toys, Warm holistic wellness, Casual community apps
- **Allowed Slop Exceptions (`allowedPatterns`):** None - strict 0-slop enforcement (no uppercase tracked eyebrows, no monospace labels outside numeric data/code).
- **Reject Rule:** Read the user's brief first. If the brief falls into **Avoid for**, explicitly reject the mismatch and propose the right family before writing code:
  - Real estate, hospitality, culinary, wellness → **Soft Organic** or **Editorial Magazine**
  - Fintech, B2B SaaS, developer tools → **Swiss International** or **Data Instrument**
  - Consumer apps, community, education → **Playful Sticker** or **Soft Organic**

## Step 1: Concept-First Design Plan (Required Before Writing Code)
Before generating HTML/JSX/TSX, write a 4-line design plan:
1. **Product Proof Above the Fold:** What concrete product proof anchors the hero? (live ledger, SVG floorplan, interactive calculator, or live HTML Device Mockup - NEVER a generic 3-stat trio).
2. **One Big Move:** Pick ONE move from **Swiss International** (Typography as visual hero (oversized display locked to grid); Oversized key numeral as primary focal anchor; Split full-bleed color field with typography crossing the seam) and state its 375px mobile plan.
3. **Section Rhythm Variation:** Confirm at most **2 consecutive sections** share the same column grid; alternate with full-bleed, statement, or interactive visual sections.
4. **Headline Wrapping:** Headings use `text-wrap: balance`, paragraphs use `text-wrap: pretty`. **NEVER** insert manual `<br>` or `<span class="line">` inside `<h1>`/`<h2>`.

## Step 2: Core Theme Tokens (Eggshell Studio)
| Variable | Value | Usage |
| --- | --- | --- |
| `--bg` | `#FDFCFC` | Primary page canvas |
| `--surface` | `#FDFCFC` | Elevated cards, panels, modals |
| `--secondary` | `#F5F3F1` | Quiet fills & themed image placeholders |
| `--border` | `#F0ECE7` | Structural dividers & outlines |
| `--text` | `#000000` | Headings & primary ink |
| `--muted` | `#777169` | Captions, helper text, metadata |
| `--accent` | `#0447FF` | Primary action & focus indicator |
| `--radius-card` | `20px` | Cards & containers |
| `--radius-btn` | `11px` | Primary & secondary buttons |
| `--image-radius` | `20px` | Photography & visual frame radius |
| `--image-ratio` | `16 / 10` | Default visual aspect ratio |
| `--image-treatment` | `natural` | Photo art direction treatment |

## Step 3: Layout Family DNA (Swiss International)
- **Grid:** 12-column asymmetric (5/7 or 4/8 splits), max-width 1280px, 8px base unit, 64px desktop / 20px mobile margin, 24px gutter, 0–4px radius.
- **Hero:** Large left-aligned grotesque headline anchored top-left with active negative space on the right.
- **Typography:** Single grotesque family (e.g. Schibsted Grotesk / Hanken Grotesk), 1.333 modular scale, 96–160px desktop display (0.95 line-height, -0.03em tracking), flush-left, zero italics or accent-colored words in headlines. (`Schibsted Grotesk` + `DM Sans`)
- **Color Proportion:** 85% crisp white/off-white canvas, 12% deep black ink, 3% single signal color reserved for the single most important action per screen.
- **Surface Rule:** Near-invisible 3-layer whisper shadow on elevated white cards: 0 0 1px rgba(0,0,0,0.4), 0 1px 1px rgba(0,0,0,0.04), 0 2px 4px rgba(0,0,0,0.04). Flat #F5F3F1 taupe cards use zero shadow.

## DECORATION KIT: HERO FIELD, HEADLINE TREATMENT, PRODUCT PROOF
Decoration is on by default. Unless the brief asks for a quiet, minimal or plain page, the hero and the closing CTA carry a visible field: anything except `none` and `rule` (`rule` is hairlines only and reads as plain). Do not ask the user to pick; choose from the brief. Visible fields for this theme: grid, panel. Every choice must carry meaning. The classes for this theme's allowed variants are already in `globals.css` (`.dk-section`, `.dk-field--*`, `.dk-h`). Never write your own gradient, glow or pattern backgrounds.

**Theme default:** field=grid · headline=plain · proof=window · layout=split
**Allowed fields:** none, grid, panel
**Allowed headline treatments:** plain, two-tone

### Decide in this order
1. **Proof** (what the product is):
   - `window`: Software whose value is on its screen.
   - `phone`: The product notifies or reaches the user; mobile-first.
   - `photo-cards`: A service where people are part of the value.
   - `photo-hero`: Photographer, hotel, food, property: the photo is the product.
2. **Headline treatment** (what the copy says). One treatment per headline; if nothing fits, `plain`:
   - `plain`: Direct and confident. Default when nothing else fits the copy. Use text-wrap: balance. Tracking -0.02em to -0.04em at display size.
   - `two-tone`: The copy has a setup, then a payoff. The split follows the meaning of the sentence. Muted part keeps at least 3:1 contrast. No gradient text.
3. **Field** (from the brief). Busy proofs (phone, photo-cards) only take calm fields (none, grid, panel):
   - Technical, developer, security, precision → `grid`
   - Consumer, personal finance, calm and trust → `panel`
   - Premium, editorial, strong brand voice → `panel`, `none`
4. **Layout:** `center` for wide proofs (window, panel); `split` for tall proofs (phone, portrait photo) or a narrative headline.
5. **Meaning test:** finish "this is here because the product/brief is ___" for each choice. If you cannot, use the theme default (`none` or `rule` only when the brief asks for a quiet page).
6. **Write the reason** as one comment directly above the hero:
   `{/* decoration: field=<id> (<why, from the brief>) · headline=<id> (<why>) · proof=<id> (<why>) · layout=<id> */}`

### Field limits
- `grid` (Precision; something engineered): Lines fall on the content column edges (container edge = a grid line). Line opacity at or below 6%. Tile the pattern at one cell size (e.g. 80px 80px); never offset a full-size repeating tile, which draws doubled lines.
- `panel` (A frame for the proof): Top edge dissolves into the background; color strengthens toward the bottom. Inner grid only near the panel base.

### Never
- headline giant + layout split: Giant type needs the full width.
- field photo + proof photo-cards/photo-hero: Two photos compete.
- field rays/flute/glow + proof phone: Too busy behind a phone with notifications.
- Two headline treatments in one headline.
- A full field in more than two sections per page. The closing CTA repeats the hero field; middle sections stay calm (construction lines, thin grid, or a panel framing a proof).
- A headline treatment in more than three places per page (hero, one section heading, closing CTA), and never two different treatments on one page.
- Animated blur, `backdrop-filter`, or a second grain layer.

### Markup
```tsx
{/* decoration: field=horizon (developer tool: the proof lands on the arc) · headline=two-tone (setup, then payoff) · proof=window (value is on screen) · layout=center */}
<section className="dk-section">
  <div className="dk-field dk-field--horizon" aria-hidden="true" />
  <h1 className="dk-h">Every request in one queue. <span className="dk-mute">Your team reads all of it.</span></h1>
  {/* proof */}
</section>
```
- Serif phrase: `<span className="dk-serif">…</span>` · Objects: `<span className="dk-objects"><span>{icon}</span>…</span>` · Marker: `<mark>…</mark>` + optional `<span className="dk-caret" />` · Narrative: `className="dk-h dk-narrative"` · Giant: `className="dk-h dk-giant"`
- Lit cells: `<i className="dk-cell" style={{ "--c": col, "--r": row }} />` per real data point · Mosaic: `<i style={{ "--v": height }} />` per column · Photo field: `<img>` inside the field, real photo only.

### Presets for this theme (reference code included)
Pick the preset whose "fits" matches the brief (prefer one with a visible field unless the brief asks for a quiet page), then start the hero and the closing CTA from its file instead of writing them from scratch. Keep its field, headline treatment, proof type and layout; replace all copy, proof content and sample photos. If no preset fits, build from the theme default with the rules above.
- **Grid** (field=grid · headline=two-tone · proof=window · layout=center): Product that sells precision. → `src/components/craftui/presets/grid.tsx`
- **People** (field=panel · headline=plain · proof=photo-cards · layout=split): Service where people are part of the value; needs a real photo. → `src/components/craftui/presets/people.tsx`
- This Free Starter pack includes 2 of 6 presets for this theme. Stay inside the allowed lists above; do not recreate other combinations by hand.

## IMAGERY PROTOCOL & PHOTO-FIRST BRIEF RULE (REQUIRED ON EVERY GENERATION)
Every landing page MUST have brief-appropriate imagery - never empty gray boxes or generic clip-art.
- **Step 1 - Pick imagery type from the brief:**
  - **Photo-First Briefs (Photographers, hotels/hospitality, culinary/F&B, real estate, travel, fashion):** Photography IS the product. **STRICTLY FORBIDDEN:** hand-drawn SVG scenes, vector landscapes, illustrations, or CSS gradients imitating photographs. (The HTML/CSS Device Mockup rule applies ONLY to digital software screens, NEVER to photos.)
  - **Digital Products (Fintech, SaaS, dev tools, web/mobile apps):** Generic CSS/SVG **Device Mockup** (laptop + phone or single phone) running **live themed HTML UI** inside the screen (never flat screenshots, never brand logos).
  - **Education, community, playful consumer:** Theme-matched SVG illustrations, stickers, or badges.
  - **Editorial, studio, Swiss, brutalism (non-photo briefs):** Typography, SVG diagrams, or floorplans; photography when the brief calls for it.
- **Active Theme Default (Eggshell Studio · Swiss International):** HTML Device Mockup or architectural SVG diagram / live ledger UI (`--image-ratio: 16 / 10`, `--image-treatment: natural`).
- **Step 2 - Strict Image Source Priority:**
  1. **User-provided photos** (or generated real-photo assets if your tool has native image generation such as Antigravity Nano Banana Pro / ChatGPT into `/public/images/<descriptive-name>.webp` using base prompt: `"Editorial photo, natural daylight, palette #FDFCFC / #000000 / #0447FF, soft shadows, no text, 16:10."`).
  2. **craftui Photo Library** (verified Unsplash photos listed below in this file or in `style-guide.md`): use these IDs exactly, hotlink `https://images.unsplash.com/<path>?w=1600&q=80&auto=format`, credit the photographer in a caption or code comment, and label it **"sample photo"**. If your tool can browse, you may propose other Unsplash photos, but ask the user to approve them first and use only IDs you have opened on unsplash.com. NEVER fabricated photo IDs, NEVER `source.unsplash.com`, NEVER Unsplash+ (premium) photos. Any caption, EXIF readout, or portfolio claim placed on stock photos MUST be labeled as a sample.
  3. **Neutral themed placeholder** (`var(--secondary)`) displaying exact aspect ratio (16:10), frame number, brief caption (`"Photo: living room with morning light, 16:10"`), and an `IMAGE_BRIEF` code comment (location, ratio, description, 3 stock keywords, generation prompt). NEVER replace missing photos with hand-drawn SVG landscapes.
- **Step 3 - Technical & treatment rules:** Content images MUST be `<img>` or `<picture>` with explicit `width`/`height` (zero CLS), `object-fit: cover`, themed background while loading, `fetchpriority="high"` on the hero image, and `loading="lazy"` on all below-the-fold images.

## PERFORMANCE BUDGET (HARD RENDERING LIMITS)
- **Content images = `<img>` / `<picture>` only:** SVG is strictly reserved for icons, small UI decorations, logos, and data charts. Never draw 100+ node inline SVG scenes or illustrations.
- **Sticky elements:** Do NOT use `backdrop-filter: blur(...)` on sticky navbars or sticky toolbars when a solid or semi-opaque surface (`bg-[var(--bg)]/95`) is sufficient.
- **Film grain / noise overlay:** Maximum **1** grain/noise layer for the entire page (never per card or per image).
- **DOM node budget:** Keep total page DOM under **~1,500 elements**.
- **KPI / Count-Up HTML rule:** NEVER render `"0"` as the initial raw HTML value for KPI numbers (causes `"0 weeks open"` in share previews before JS runs). Render the real final value in HTML and animate progressively only after client hydration.

## PHOTO LIBRARY (VERIFIED UNSPLASH SAMPLE PHOTOS)
Hotlink as `https://images.unsplash.com/<path>?w=1600&q=80&auto=format` (add `&fit=crop&ar=4:3` to crop). Credit in a caption or comment: "Sample photo: <author> on Unsplash". Replace with the user's own photos before launch. Other categories are listed in style-guide.md.
**workspace**
- `photo-1499750310107-5fef28a66643` · Laptop and coffee on wooden desk · Andrew Neel (@andrewtneel) · unsplash.com/photos/cckf4TsHAuw
- `photo-1487017159836-4e23ece2e4cf` · Laptop and mouse on wooden desk · Luca Bravo (@lucabravo) · unsplash.com/photos/9l_326FISzk
- `photo-1530893609608-32a9af3aa95c` · Laptop and accessories on city desk · Austin Poon (@austinpoon) · unsplash.com/photos/JO_S6ewBqAk
- `photo-1501504905252-473c47e087f8` · Laptop and notebook on wooden desk · Nick Morrison (@nickmorrison) · unsplash.com/photos/FHnnjk1Yj7Y
- `photo-1611677806845-363fccca2c51` · Laptop on brown wooden table · Geert Pieters (@shotsbywolf) · unsplash.com/photos/XAg7CqxcIx4
- `photo-1575318634028-6a0cfcb60c59` · Home office workspace with wooden desk · Max Andrey (@maxandrey) · unsplash.com/photos/TlRQin0iwjE
- `photo-1476365518243-f738bf58443d` · Laptop and headphones on wooden table · Dawid Liberadzki (@dawidliberadzki) · unsplash.com/photos/vPFbVB7DPZI
- `photo-1558478551-1a378f63328e` · Home office desk with laptop and planner · Alexa Williams (@glamorousplanning) · unsplash.com/photos/RaYjMmmaSCA
**team**
- `photo-1603201667141-5a2d4c673378` · People sitting in front of laptop computers · Cherrydeck (@cherrydeck) · unsplash.com/photos/rMILC1PIwM0
- `photo-1681949103006-70066fb25dfe` · A group of people sitting around a white table · Sable Flow (@sableflow) · unsplash.com/photos/T74mVg__F_k
- `photo-1572021335469-31706a17aaef` · Four coworkers smiling around a laptop · Jud Mackrill (@judmackrill) · unsplash.com/photos/Of_m3hMsoAA
- `photo-1690378820474-b468b8ee64d3` · A group of people around a table with laptops · Lyubomyr Reverchuk (@lreverchuk) · unsplash.com/photos/rtD_lcsN6_U
- `photo-1603201667230-bd139210db18` · People collaborating in a modern office · Cherrydeck (@cherrydeck) · unsplash.com/photos/UpsEF48wAgk
- `photo-1630487656049-6db93a53a7e9` · People reviewing documents in a workspace · Andreea Avramescu (@minakko) · unsplash.com/photos/wR56AUlEsE4
- `photo-1758518731706-be5d5230e5a5` · Business team collaborating in a modern office · Vitaly Gariev (@silverkblack) · unsplash.com/photos/_4tpElFQemQ
- `photo-1603195827187-459ab02554a0` · People collaborating on an office laptop · Cherrydeck (@cherrydeck) · unsplash.com/photos/Qx7A7SChpnI
**architecture**
- `photo-1488972685288-c3fd157d7c7a` · Angular balconies on a modern facade · Anders Jildén (@andersjilden) · unsplash.com/photos/Sc5RKXLBjGg
- `photo-1766445318570-1dc4bf3f5d79` · Curved wooden ceiling with warm light · zai Dan (@danzai_ph) · unsplash.com/photos/JS3BH31COQg
- `photo-1479839672679-a46483c0e7c8` · Modern white building with cantilevered sections · Joel Filipe (@joelfilip) · unsplash.com/photos/RFDP7_80v5A
- `photo-1527576539890-dfa815648363` · Twisting towers against a gray sky · Joakim Nådell (@joakimnadell) · unsplash.com/photos/K67sBVqLLuw
- `photo-1758801306823-61a81ee3ede5` · Wooden spiral staircase with concrete steps · Declan Sun (@declansun) · unsplash.com/photos/xi0avF26R70
- `photo-1758800601206-11fe50fb1da8` · Wooden staircase with warm light · Declan Sun (@declansun) · unsplash.com/photos/J9NFc4iJmrA
**product**
- `photo-1695157712101-7336d70c373e` · Sunglasses on a white object · Kate Laine (@kikimora33) · unsplash.com/photos/7zVkSRYgQ4k
- `photo-1695157712163-f8ae0d2a835b` · Glasses on a white object · Kate Laine (@kikimora33) · unsplash.com/photos/Lm75Yu4luAk
- `photo-1695157712043-6d43f7a13803` · Glasses on a table · Kate Laine (@kikimora33) · unsplash.com/photos/KZ3WG94zV38
- `photo-1614098691332-7b838d40ca53` · Clear glass with brown liquid · Robin McSkelly (@robinmcskelly) · unsplash.com/photos/VyfllVu3BvI
- `photo-1654524438022-bd79018661c1` · Two white candles on a table · Marek Mucha (@marcc) · unsplash.com/photos/ykg6ILZf7Zk
- `photo-1680503504076-e5c61901c36d` · Perfume bottle on a shelf · Alex Duong (@alexd_228) · unsplash.com/photos/9XRpBxUoAm4
- `photo-1711818032617-0959ed594603` · Apple sliced in half with a knife · Kajetan Powolny (@brutalgeometric) · unsplash.com/photos/XnM_Ovt6ysY

## MOTION SPECIFICATION - SMOOTH, SUBTLE, CANTIK
- **Family Motion Character (Swiss International):** Precise, brisk · Base 160–240ms · Easing cubic-bezier(0.65, 0, 0.35, 1).
- **Signature Moment:** Hero headline lines reveal cleanly via clip-path mask.
- **Forbidden Motion:** Bounce springs or exaggerated parallax.
- **Allowed Animated Properties ONLY:** `transform`, `opacity`, `clip-path`, and bounded `filter: blur()` (max `12px`, never on full large sections). All animations disable cleanly under `@media (prefers-reduced-motion: reduce)`.
- **Recommended Headline Combo:** `fade + blur(8px -> 0) + rise(14px -> 0)`, `640ms`, `var(--ease-out)`.
- **Per-Element Choreography:**
  - *Preload / First paint:* No full-screen spinners. Page fades `0 -> 1` in `400ms`; images fade in over themed canvas background.
  - *Hero headline & visual:* One choreographed entrance per page - clip-path/blur-rise `640ms` (stagger `80ms` per block, never manual `<span class="line">`), hero visual scales `0.98 -> 1` in `900ms`.
  - *Section reveal:* Fade + rise `14px` (max `24px`) at 20% viewport via `IntersectionObserver`, **once only** (never re-trigger on scroll up); stagger max 6 child items at `60ms`.
  - *Buttons & links:* Hover color/border shift `160ms`, primary CTA arrow shifts `+3px`, active press `scale(0.97)` in `80ms`; text links draw underline `scaleX(0 -> 1)` in `280ms`.
  - *Cards & table rows:* Subtle background/border shift `160ms` + inner image zoom `1.03` in `600ms` - **NEVER** lift cards with negative `translateY` + drop shadow.
  - *Accordion:* Smooth `grid-template-rows: 0fr -> 1fr` in `280ms`.
  - *Idle / ambient:* At most **1** subtle ambient motion per page (6–40s cycle), paused off-screen.
- **Data, Charts & Dashboards (when applicable):** Animate in reading order - Grid/axes fade (`300ms`) → Line draws via `stroke-dashoffset` (`900ms`) or Bars grow via `scaleY` from bottom (`600ms`, stagger `30ms`, max 12 bars) or Donut sweeps (`800ms`) → Key KPI counts up (`800ms`, tabular numerals). Live data updates morph in `300–400ms` + `1.2s` subtle background highlight flash. Zero 3D, spin, or bounce on charts; fully readable within `1s`.
- **Smooth Scroll (Lenis - Conditional on Performance Budget):**
  - **Performance Gate:** Enable **Lenis** ONLY if the page passes the Performance Budget (≤1,500 DOM nodes, `<img>` content images, no sticky `backdrop-filter`). On heavy pages, use native browser scroll.
  - **Tuned Settings:** Start at `lerp: 0.12` (or `duration: 1.0` ease-out), `smoothWheel: true`, `syncTouch: false`. Test with both mouse wheel and trackpad.
  - **CRITICAL CSS Guard:** Whenever Lenis is active, CSS `scroll-behavior: smooth` MUST be disabled (otherwise browser smooth-scroll fights Lenis every frame and feels rubbery). Always include official `lenis.css` rules (`html.lenis { height: auto; }`, `.lenis.lenis-smooth { scroll-behavior: auto !important; }`) and scope CSS fallback to `html:not(.lenis) { scroll-behavior: smooth; scroll-padding-top: 84px; }`.
  - Anchor links scroll with sticky navbar offset (`offset: -84`, `duration: 1.0`). Add `data-lenis-prevent` to inner scrollable modals, dropdowns, wide tables, and code blocks.
  - **Reduced motion:** Do NOT initialize Lenis at all when `prefers-reduced-motion: reduce` matches.
  - **Forbidden:** Forced per-section scroll-snap locking, altered wheel speed multipliers, or `lerp < 0.06` (sluggish feel).
  ```ts
  import Lenis from 'lenis';

  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const lenis = new Lenis({ lerp: 0.12, smoothWheel: true, syncTouch: false });
    function raf(t: number) { lenis.raf(t); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);

    document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href') || '');
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target as HTMLElement, { offset: -84, duration: 1.0 });
    }));
  }
  ```

## SLOP LIST v2026.12 (Default Patterns Audit - NOT Blind Bans)
Slop is unexamined default choices, not the mere presence of a pattern. You may use a listed pattern ONLY if the brief or this theme's `allowedPatterns` justifies it, and you must state why in your final self-check.

1. **Warm cream canvas + high-contrast serif + terracotta accent** (Color)
   - Why slop: Overused 2026 AI editorial default applied indiscriminately to unrelated products.
   - Alternative: Choose palette temperature and ink contrast directly from the product's physical world.
   - Allowed when: The brief is a print publication, craft bakery, or organic brand and the theme defines it.
2. **Near-black (#0B0B0B / #111) + single bright neon green or red-orange accent** (Color)
   - Why slop: Current default AI dark-mode cliché, especially misplaced on consumer products.
   - Alternative: Use calibrated neutral surfaces with semantic status colors or a light canvas suited to the audience.
   - Allowed when: The product is a developer tool, terminal, or trading cockpit (Instrument Data family).
3. **Purple, blue, or cyan gradients and neon glow shadows** (Color)
   - Why slop: Classic unguided LLM fallback that signals template generation immediately.
   - Alternative: Flat disciplined surfaces, crisp 1px borders, and intentional solid color blocking.
   - Allowed when: Brand guidelines explicitly mandate a gradient identity.
4. **Multi-colored pastel cards with one random color per category** (Color)
   - Why slop: Looks like a generic feature-grid template rather than an intentional palette.
   - Alternative: Use one unified neutral surface and differentiate items through typography, photography, or layout.
   - Allowed when: Color-coding carries real semantic meaning in a data or playful consumer product.
5. **Subtle decorative background gradients with no structural role** (Color)
   - Why slop: Adds visual noise without improving hierarchy or brand recall.
   - Alternative: Commit to a clean solid canvas or bold full-bleed color block.
   - Allowed when: The theme's glass/surface depth explicitly requires subtle ambient contrast.
6. **One word in every headline styled italic, colored, or different weight** (Typography)
   - Why slop: The single most recognizable 2026 AI hero/section headline template tell.
   - Alternative: Set headlines in one color and weight; create emphasis through scale, line breaks, or adjacent visual elements.
   - Allowed when: Used once as an intentional brand motif, never repeated on every section heading.
7. **ALL CAPS tracked eyebrow labels above every heading** (Typography)
   - Why slop: Adds redundant chrome and slows down scanning.
   - Alternative: Let the heading stand on its own or use concise sentence-case context only when needed.
   - Allowed when: The layout family is Swiss or Instrument Data and the label conveys real metadata.
8. **Monospace micro-labels on non-technical consumer products** (Typography)
   - Why slop: Makes consumer, pet, food, or wellness brands feel like a developer CLI.
   - Alternative: Use the body humanist sans or editorial caption style for metadata.
   - Allowed when: The product is genuinely technical (dev tools, telemetry, financial ledgers).
9. **Defaulting to Inter or Space Grotesk without typographic intent** (Typography)
   - Why slop: Default AI font pairing that makes unrelated products look identical.
   - Alternative: Pair expressive, domain-appropriate fonts (e.g. Schibsted Grotesk, Newsreader, Bricolage Grotesque, IBM Plex Sans, Young Serif).
   - Allowed when: A product requires neutral system legibility inside dense UI tables.
10. **01 / 02 / 03 numbering on non-sequential content** (Chrome)
   - Why slop: Numbers imply order or steps; decorative numbering is visual clutter.
   - Alternative: Reserve numbers strictly for real step-by-step processes, indexes, or ranked data.
   - Allowed when: Content is genuinely ordered (steps, chapters, ranked catalog).
11. **Label pattern 'WORD - fragment' (e.g. 'SYSTEM - built for speed')** (Chrome)
   - Why slop: Formulaic AI copywriting tic that pads headers with filler.
   - Alternative: Write one direct phrase or drop the label completely.
   - Allowed when: Rarely needed; prefer direct headings.
12. **Chaining unrelated metadata with middots ('A · B · C')** (Chrome)
   - Why slop: Creates dense, hard-to-scan metadata strips across every card.
   - Alternative: Limit to at most two essential facts separated by clear spacing or hierarchy.
   - Allowed when: Compact tabular or status rows where horizontal space is tight.
13. **Putting → or ↗ arrows on every button and link** (Chrome)
   - Why slop: Visual stutter when repeated across an entire page.
   - Alternative: Reserve ↗ strictly for external links and → for at most the primary hero CTA.
   - Allowed when: External links or a single primary directional action.
14. **Micro badges/pills that add zero new information** (Chrome)
   - Why slop: Pills like 'New', 'AI-Powered', or 'Best-in-class' dilute real status indicators.
   - Alternative: Only render a badge when it communicates actionable state (Free/Pro, Live, Beta, Paid).
   - Allowed when: The badge communicates real state, tier, or filterable taxonomy.
15. **Uniform SaaS card kit (identical cards, identical radius, soft gray shadows)** (Layout)
   - Why slop: Makes every section look generated from the same generic wireframe.
   - Alternative: Vary section rhythm: pair editorial splits, asymmetric grids, full-bleed bands, and open whitespace.
   - Allowed when: True catalog grids where users compare homogeneous items (e.g., products, themes).
16. **3–4 column feature grid with a small icon inside a rounded square/circle** (Layout)
   - Why slop: The #1 default AI features section skeleton.
   - Alternative: Show the actual product UI, a real workflow sequence, or typographic rows with concrete proof.
   - Allowed when: Compact utility lists where scannable icons speed up comprehension.
17. **'How it works' with 3 numbered circles in a horizontal row** (Layout)
   - Why slop: Predictable template filler that rarely reflects how the product actually feels.
   - Alternative: Demonstrate the workflow through a real interactive artifact, timeline, or concrete before/after.
   - Allowed when: A genuine 3-step physical or onboarding sequence with distinct visual artifacts per step.
18. **3-column pricing with middle card highlighted + 'Most Popular' badge** (Layout)
   - Why slop: Default pricing wireframe even when the product has a simpler or usage-based model.
   - Alternative: Match the layout to the actual pricing model (single lifetime card, split comparison, or transparent table).
   - Allowed when: The product genuinely sells 3 tiered plans with one recommended tier.
19. **Centered FAQ accordion inside a bordered box** (Layout)
   - Why slop: Generic bottom-of-page filler.
   - Alternative: Use a clean 2-column split (sticky intro left, hairline list right) or inline answers next to pricing.
   - Allowed when: Long support documentation where search/accordion density is required.
20. **Rounded colored CTA banner with an email input at the bottom** (Layout)
   - Why slop: Generic SaaS closing block disconnected from the page's concept.
   - Alternative: Close with a strong typographic statement, a direct product action, or an echo of the hero's visual motif.
   - Allowed when: A newsletter or waitlist is the primary conversion goal.
21. **Nested boxes inside boxes inside bordered containers** (Layout)
   - Why slop: Creates claustrophobic visual clutter and wastes padding.
   - Alternative: Use whitespace, alignment, and single hairline dividers instead of nested cards.
   - Allowed when: Hardware/browser mockups framing a real product screenshot.
22. **Broadsheet wireframe (hairlines everywhere, 0 radius, crammed columns)** (Layout)
   - Why slop: Becoming a recognizable AI 'minimalist' cliché when applied without editorial hierarchy.
   - Alternative: Give content breathing room, clear focal points, and intentional column rhythm.
   - Allowed when: Editorial publication or Brutalist theme explicitly designed around exposed grids.
23. **Oversized faded brand wordmark spanning the bottom of the footer** (Layout)
   - Why slop: Overused 2024–2026 template footer cliché.
   - Alternative: End with a crisp, compact, well-proportioned footer.
   - Allowed when: A Poster Graphic or high-fashion editorial brand explicitly uses giant typography as its signature.
24. **Generic AI copy ('Unlock', 'Seamless', 'Revolutionize', 'Supercharge', 'tanpa ribet')** (Content)
   - Why slop: Empty marketing clichés that erode reader trust.
   - Alternative: Write plain, concrete copy from the user's perspective describing exact outcomes.
   - Allowed when: Never - always rewrite with concrete language.
25. **Lorem Ipsum, gray placeholder boxes, or generic vector illustrations** (Content)
   - Why slop: Instantly breaks visual realism and hides layout flaws.
   - Alternative: Use real photography, realistic domain data, and authentic UI states.
   - Allowed when: Never in shipped demos or templates.
26. **Vague CTA labels ('Get Started', 'Submit', 'Learn More', 'Mulai')** (Content)
   - Why slop: Forces users to guess what happens after clicking.
   - Alternative: State the concrete consequence ('Copy .cursorrules', 'Preview 30 Themes', 'Get Lifetime Pass - $79').
   - Allowed when: Compact secondary navigation links where context is unmistakable.
27. **Fade-and-slide-up or blur reveal on every scrolled section** (Motion)
   - Why slop: Makes pages feel sluggish, leaves blank gaps while scrolling, and screams AI template.
   - Alternative: Choreograph ONE entrance moment in the hero; keep below-the-fold sections immediately visible and crisp.
   - Allowed when: Strictly for the hero entrance or a single deliberate reveal moment.
28. **Hover-lift elevation on every single card, including non-clickable ones** (Motion)
   - Why slop: Misleads users into thinking static cards are clickable buttons.
   - Alternative: Reserve hover & press micro-interactions strictly for interactive controls and links.
   - Allowed when: The entire card is an interactive link or selectable control.

## MANDATORY END-OF-GENERATION SELF-CHECK (TARGET: SLOP COUNTER = 0)
Allowed pattern exceptions for this theme: `NONE (strict 0-slop enforcement)`.
Before declaring the task complete, audit your generated code against ALL 15 checks below (answer Yes/No). If ANY disallowed pattern is "Yes", **fix it before finishing** (and run `node scripts/craftui-check.mjs <path>` when available):
1. [ ] **No uppercase tracked eyebrows** (`uppercase` + `letter-spacing > 0.04em` on text ≤13px) unless explicitly allowed.
2. [ ] **No monospace labels in non-technical themes** (`font-mono` only on `code`, `pre`, or tabular numeric cells unless allowed).
3. [ ] **No single colored/italic accent word** inside `<h1>`/`<h2>` (`<em>`, `<i>`, accented `<span>`). Exception: the theme's allowed Decoration Kit treatment (`.dk-mute`, `.dk-serif`, `<mark>`), declared in the decoration comment.
4. [ ] **No manual headline line breaks** (`<br>` or `<span class="line">` inside headings); `text-wrap: balance` applied to headings & `text-wrap: pretty` to paragraphs.
5. [ ] **No decorative gradients or colored glow shadows** (`linear-gradient`/`radial-gradient` on non-image backgrounds; colored `box-shadow` blur ≥20px). Exception: the `.dk-field--*` classes in `globals.css`, used as the Decoration Kit allows.
6. [ ] **No default AI fonts** (`Inter` or `Space Grotesk` unless explicitly specified by this theme).
7. [ ] **No fake sequential numbering** (`01`, `02`, `03` in eyebrows outside an actual `<ol>`).
8. [ ] **No arrows on every button** (at most 1 primary CTA uses `→` or `↗`).
9. [ ] **No 3+ sibling icon-in-box card grids** (use lists, tables, or varied editorial layouts).
10. [ ] **No 3-column pricing with highlighted "Most Popular" middle card**.
11. [ ] **No rounded colored bottom CTA banner with email input**.
12. [ ] **No hover card lift** (`:hover` with negative `translateY` + shadow).
13. [ ] **No excessive reveal** (rise >24px, blur >12px, blur on whole large section, or repeating scroll reveals).
14. [ ] **No generic AI buzzwords** (`unlock`, `seamless`, `revolutionize`, `elevate`, `empower`, `supercharge`, `tanpa ribet`).
15. [ ] **No open placeholders & no repeated grid monotony** (zero `[UPPERCASE BRACKETS]`, `Lorem ipsum`, or `TODO`; max 2 consecutive sections sharing the same column grid).
16. [ ] **Photo-First & Performance Budget passed** (zero multi-node SVG scenes imitating photos; all stock photos labeled "sample photo"; ≤1,500 DOM nodes; max 1 grain layer; no sticky `backdrop-filter`; KPIs render final non-zero HTML; `scroll-behavior: smooth` disabled whenever Lenis is active).
17. [ ] **Decoration Kit passed** (a `decoration:` comment above the hero gives a brief-based reason for field, headline, proof and layout; only allowed variants; full field in at most 2 sections, hero and closing CTA; one headline treatment per page; no busy proof on a loud field).
