#!/usr/bin/env node
/**
 * craftui check — Automated Slop List v2.1 detector (Target: 0 slop patterns)
 * Usage:
 *   node scripts/craftui-check.mjs <file-or-dir> [--family swiss|editorial|brutalism|poster|gallery|instrument|organic|playful] [--json]
 *
 * Exits 0 when slop counter is 0; exits 1 with machine-readable fix list otherwise.
 */

import fs from "node:fs";
import path from "node:path";

const FAMILY_ALLOWED_PATTERNS = {
  swiss: [],
  editorial: ["cream-serif-terracotta", "generic-broadsheet-grid"],
  brutalism: ["generic-broadsheet-grid"],
  poster: ["giant-footer-wordmark"],
  gallery: [],
  instrument: ["near-black-neon-accent", "monospace-non-technical"],
  organic: ["cream-serif-terracotta"],
  playful: [],
};

const SCAN_EXTENSIONS = new Set([".html", ".htm", ".jsx", ".tsx", ".css"]);

function parseArgs(argv) {
  const targets = [];
  let family = "swiss";
  let json = false;
  let allowDefaultFonts = false;

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--family" && argv[i + 1]) {
      family = argv[++i].toLowerCase();
    } else if (arg === "--json") {
      json = true;
    } else if (arg === "--allow-default-fonts") {
      allowDefaultFonts = true;
    } else if (arg === "--help" || arg === "-h") {
      console.log(
        `craftui check — Slop List v2.1 automated auditor\n\nUsage:\n  node scripts/craftui-check.mjs <file-or-dir> [--family <family>] [--json]\n\nFamilies: ${Object.keys(FAMILY_ALLOWED_PATTERNS).join(", ")}`
      );
      process.exit(0);
    } else if (!arg.startsWith("-")) {
      targets.push(arg);
    }
  }
  return { targets, family, json, allowDefaultFonts };
}

function collectFiles(targetPath) {
  const abs = path.resolve(targetPath);
  if (!fs.existsSync(abs)) {
    throw new Error(`Path not found: ${targetPath}`);
  }
  const stat = fs.statSync(abs);
  if (stat.isFile()) return [abs];
  const results = [];
  for (const entry of fs.readdirSync(abs, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".next" || entry.name.startsWith(".")) continue;
    const child = path.join(abs, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectFiles(child));
    } else if (SCAN_EXTENSIONS.has(path.extname(entry.name).toLowerCase())) {
      results.push(child);
    }
  }
  return results;
}

function lineOf(content, index) {
  return content.slice(0, index).split("\n").length;
}

function auditFile(filePath, allowedPatterns, allowDefaultFonts) {
  const raw = fs.readFileSync(filePath, "utf8");
  const findings = [];
  const isAllowed = (slug) => allowedPatterns.includes(slug);

  // Decoration Kit CSS (.dk-* rules generated into globals.css) is sanctioned decoration:
  // gradients, masks and glows inside those rule blocks are not counted as slop.
  const dkRanges = [...raw.matchAll(/(^|\n)[^{}\n]*\.dk-[^{]*\{[^}]*\}/g)].map((m) => [m.index, m.index + m[0].length]);
  const inDecorationKit = (index) => typeof index === "number" && dkRanges.some(([a, b]) => index >= a && index < b);

  const report = (slug, label, index, fix) => {
    if (isAllowed(slug)) return;
    if (slug === "decorative-gradient-glow" && inDecorationKit(index)) return;
    findings.push({
      file: filePath,
      line: typeof index === "number" ? lineOf(raw, index) : 1,
      pattern: slug,
      label,
      fix,
    });
  };

  // 1. Uppercase tracked eyebrow (<= 13px + uppercase + letter-spacing > 0.04em)
  const cssEyebrowRe = /text-transform\s*:\s*uppercase[^}]*letter-spacing\s*:\s*0?\.(0[5-9]|[1-9]\d*)em/gi;
  for (const m of raw.matchAll(cssEyebrowRe)) {
    report(
      "all-caps-tracked-eyebrow",
      "Uppercase tracked eyebrow label",
      m.index,
      "Use sentence case without wide letter-spacing."
    );
  }
  const twEyebrowRe = /class(?:Name)?=["'][^"']*\buppercase\b[^"']*\btracking-(?:wider|widest|\[0\.(?:0[5-9]|[1-9]\d*)em\])[^"']*\btext-(?:xs|\[(?:9|10|11|12|13)px\])[^"']*["']/gi;
  for (const m of raw.matchAll(twEyebrowRe)) {
    report(
      "all-caps-tracked-eyebrow",
      "Uppercase tracked small eyebrow label",
      m.index,
      "Use sentence case without tracking-wider/widest."
    );
  }

  // 2. Monospace labels in non-technical themes
  const monoLabelRe = /<(?:span|p|div|th|label)\b[^>]*class(?:Name)?=["'][^"']*\bfont-mono\b[^"']*["'][^>]*>([^<]{2,40})<\//gi;
  for (const m of raw.matchAll(monoLabelRe)) {
    const inner = m[1].trim();
    const isNumericOnly = /^[\d.,$%+\-/: \s]+$/.test(inner);
    if (!isNumericOnly) {
      report(
        "monospace-non-technical",
        `Monospace label ("${inner.slice(0, 24)}") in non-technical theme`,
        m.index,
        "Switch label to body font; reserve monospace for code, pre, or numeric data cells."
      );
    }
  }

  // 3. Single colored or italic word inside h1/h2
  const headingAccentRe = /<h[12]\b[^>]*>(?:(?!<\/h[12]>)[\s\S])*?(?:<(?:em|i)\b|<span\b[^>]*text-(?:\[var\(--accent\)\]|primary|accent))[\s\S]*?<\/h[12]>/gi;
  for (const m of raw.matchAll(headingAccentRe)) {
    report(
      "accent-italic-headline",
      "Italic or accent-colored word inside h1/h2 headline",
      m.index,
      "Render headline in one uniform upright color and style."
    );
  }

  // 4. Manual headline line breaks (<br> or <span class="line"> inside h1/h2/h3)
  const manualBreakRe = /<h[123]\b[^>]*>[\s\S]*?(?:<br\s*\/?>|<span\b[^>]*class(?:Name)?=["'][^"']*\bline\b[^"']*["'])[\s\S]*?<\/h[123]>/gi;
  for (const m of raw.matchAll(manualBreakRe)) {
    report(
      "manual-headline-break",
      "Manual line break (<br> or span.line) inside heading",
      m.index,
      "Remove manual line breaks and apply CSS text-wrap: balance to headings."
    );
  }

  // 5. Decorative gradients & colored glow shadows (blur >= 20px)
  const glowShadowRe = /box-shadow\s*:\s*[^;]*(?:2\d|[3-9]\d|\d{3})px[^;]*(?:rgba?\([^)]+\)|#[0-9a-f]{3,8})/gi;
  for (const m of raw.matchAll(glowShadowRe)) {
    if (!/rgba\(\s*0\s*,\s*0\s*,\s*0/i.test(m[0])) {
      report(
        "decorative-gradient-glow",
        "Colored glow box-shadow (blur >= 20px)",
        m.index,
        "Use solid theme surface & 1px border instead of colored glow shadows."
      );
    }
  }
  const bgGradientRe = /background(?:-image)?\s*:\s*(?:linear|radial)-gradient\(/gi;
  for (const m of raw.matchAll(bgGradientRe)) {
    // Allow link-draw underline helper linear-gradient(currentColor, currentColor)
    const slice = raw.slice(m.index, m.index + 80);
    if (!/currentColor/i.test(slice)) {
      report(
        "decorative-gradient-glow",
        "Decorative CSS gradient on non-image background",
        m.index,
        "Use solid theme canvas/surface tokens instead of decorative gradients."
      );
    }
  }

  // 6. Default AI fonts (Inter / Space Grotesk) when not declared in theme
  if (!allowDefaultFonts) {
    const defaultFontRe = /font-family\s*:\s*[^;]*\b(?:Inter|Space Grotesk)\b/gi;
    for (const m of raw.matchAll(defaultFontRe)) {
      report(
        "default-ai-font",
        "Default AI font (Inter or Space Grotesk)",
        m.index,
        "Use the active theme's declared display & body fonts."
      );
    }
  }

  // 7. Fake sequential numbering (01, 02) in eyebrows outside <ol>
  const fakeNumRe = /<(?:span|p|div)\b[^>]*>\s*0[1-9]\s*(?:\/|—|-|\s+[A-Z])/g;
  for (const m of raw.matchAll(fakeNumRe)) {
    report(
      "fake-sequential-numbering",
      "Non-sequential 01/02 numbering outside <ol>",
      m.index,
      "Remove decorative 01/02 prefix or use a real ordered list <ol>."
    );
  }

  // 8. Arrows on every button (>1 button/CTA with → or ↗)
  const arrowBtnMatches = [...raw.matchAll(/<(?:button|a)\b[^>]*>[^<]*(?:→|↗|&rarr;)[^<]*<\/(?:button|a)>/gi)];
  if (arrowBtnMatches.length > 1) {
    report(
      "arrows-on-every-button",
      `${arrowBtnMatches.length} buttons/links contain arrow icons (→ / ↗)`,
      arrowBtnMatches[1].index,
      "Keep arrow indicator on at most ONE primary CTA button."
    );
  }

  // 9. Highlighted middle pricing ("Most Popular" / "Paling Dipilih")
  const popularPricingRe = /\b(?:most popular|paling dipilih|best value)\b/gi;
  for (const m of raw.matchAll(popularPricingRe)) {
    report(
      "highlighted-middle-pricing",
      `Generic highlighted pricing badge ("${m[0]}")`,
      m.index,
      "Use a transparent pricing table or single-price card without a 'Most Popular' badge."
    );
  }

  // 10. Hover card lift (:hover with negative translateY + shadow)
  const hoverLiftCssRe = /:hover[^{]*\{[^}]*translateY\(\s*-\d+px\s*\)[^}]*box-shadow/gi;
  for (const m of raw.matchAll(hoverLiftCssRe)) {
    report(
      "hover-card-lift",
      "Card lifts on hover (negative translateY + box-shadow)",
      m.index,
      "Use subtle background/border color shift (160ms) instead of lifting cards."
    );
  }
  const hoverLiftTwRe = /hover:-translate-y-\S+[^"']*hover:shadow-/gi;
  for (const m of raw.matchAll(hoverLiftTwRe)) {
    report(
      "hover-card-lift",
      "Tailwind card lift on hover (hover:-translate-y + hover:shadow)",
      m.index,
      "Replace with subtle border/background color shift."
    );
  }

  // 11. Excessive reveal (rise > 24px or blur > 12px)
  const excessiveRiseRe = /--rise\s*:\s*(\d+)px/gi;
  for (const m of raw.matchAll(excessiveRiseRe)) {
    if (Number(m[1]) > 24) {
      report(
        "excessive-reveal",
        `Reveal rise distance ${m[1]}px exceeds 24px cap`,
        m.index,
        "Set --rise to 14px (max 24px)."
      );
    }
  }
  const excessiveBlurRe = /--blur\s*:\s*(\d+)px|filter\s*:\s*blur\((\d+)px\)/gi;
  for (const m of raw.matchAll(excessiveBlurRe)) {
    const val = Number(m[1] || m[2]);
    if (val > 12) {
      report(
        "excessive-reveal",
        `Reveal blur ${val}px exceeds 12px cap`,
        m.index,
        "Keep reveal blur <= 12px (recommended 8px)."
      );
    }
  }

  // 12. Generic AI buzzwords
  const buzzwordRe = /\b(?:unlock|seamless|revolutionize|elevate|empower|supercharge|tanpa ribet)\b/gi;
  for (const m of raw.matchAll(buzzwordRe)) {
    report(
      "generic-ai-buzzwords",
      `Generic AI buzzword ("${m[0]}")`,
      m.index,
      "Rewrite in concrete, product-specific plain language."
    );
  }

  // 13. Open unfilled placeholders ([UPPERCASE], Lorem ipsum, TODO)
  const openPlaceholderRe = /\[[A-Z][A-Z0-9 _-]{3,}\]|\bLorem ipsum\b|\bTODO:/g;
  for (const m of raw.matchAll(openPlaceholderRe)) {
    report(
      "open-placeholders",
      `Unfilled placeholder ("${m[0]}")`,
      m.index,
      "Fill with realistic domain copy or an intentional themed placeholder + IMAGE_BRIEF comment."
    );
  }

  // 14. Repeated identical grid structure (>2 consecutive sections)
  const sectionGridPatterns = [];
  const sectionRe = /<section\b[\s\S]*?<\/section>/gi;
  for (const m of raw.matchAll(sectionRe)) {
    const gridMatch = m[0].match(/grid-cols-\d+|md:grid-cols-\d+|lg:grid-cols-\d+/g);
    const sig = gridMatch ? gridMatch.sort().join("|") : "none";
    sectionGridPatterns.push({ sig, index: m.index });
  }
  let streak = 1;
  for (let i = 1; i < sectionGridPatterns.length; i++) {
    if (
      sectionGridPatterns[i].sig !== "none" &&
      sectionGridPatterns[i].sig === sectionGridPatterns[i - 1].sig
    ) {
      streak++;
      if (streak > 2) {
        report(
          "repeated-grid-monotony",
          `${streak} consecutive sections share identical grid (${sectionGridPatterns[i].sig})`,
          sectionGridPatterns[i].index,
          "Break rhythm with a full-width, statement, or interactive visual section (max 2 identical grids in a row)."
        );
      }
    } else {
      streak = 1;
    }
  }

  // 15. Heavy inline SVG scene (>30 geometric primitives — photo-first & performance budget)
  const svgBlockRe = /<svg\b[\s\S]*?<\/svg>/gi;
  for (const m of raw.matchAll(svgBlockRe)) {
    const primitives = (m[0].match(/<(?:path|rect|circle|ellipse|polygon|polyline|line)\b/gi) || []).length;
    if (primitives > 30) {
      report(
        "heavy-svg-scene",
        `Heavy inline <svg> with ${primitives} primitives (budget <= 30 for icons/charts)`,
        m.index,
        "Replace hand-drawn SVG scenes with <img>/<picture> photography or neutral themed placeholders."
      );
    }
  }

  // 16. Lenis + CSS scroll-behavior: smooth conflict
  if (
    /\bLenis\b/.test(raw) &&
    /scroll-behavior\s*:\s*smooth/i.test(raw) &&
    !/\.lenis-smooth|html:not\(\.lenis\)/.test(raw)
  ) {
    const idx = raw.search(/scroll-behavior\s*:\s*smooth/i);
    report(
      "lenis-scroll-conflict",
      "scroll-behavior: smooth active alongside Lenis without lenis.css guard",
      idx,
      "Include .lenis.lenis-smooth { scroll-behavior: auto !important; } or scope to html:not(.lenis)."
    );
  }

  // 17. Sticky element using backdrop-filter blur
  const stickyBlurTwRe = /class(?:Name)?=["'][^"']*\bsticky\b[^"']*\bbackdrop-blur\b[^"']*["']|class(?:Name)?=["'][^"']*\bbackdrop-blur\b[^"']*\bsticky\b[^"']*["']/gi;
  for (const m of raw.matchAll(stickyBlurTwRe)) {
    report(
      "sticky-backdrop-filter",
      "Sticky element uses backdrop-blur (causes scroll jank with Lenis)",
      m.index,
      "Use a solid or semi-opaque surface background (e.g. bg-[var(--bg)]/95) instead of backdrop-blur."
    );
  }
  const stickyBlurCssRe = /position\s*:\s*sticky[^}]*backdrop-filter\s*:\s*blur/gi;
  for (const m of raw.matchAll(stickyBlurCssRe)) {
    report(
      "sticky-backdrop-filter",
      "CSS sticky rule uses backdrop-filter: blur",
      m.index,
      "Replace sticky backdrop-filter with a solid or semi-opaque background."
    );
  }

  // 18. Multiple grain/noise SVG overlays (>1 feTurbulence per page)
  const noiseMatches = [...raw.matchAll(/<feTurbulence\b/gi)];
  if (noiseMatches.length > 1) {
    report(
      "multiple-grain-overlays",
      `${noiseMatches.length} feTurbulence noise overlays found (budget: max 1 per page)`,
      noiseMatches[1].index,
      "Use at most one page-level grain overlay instead of per-image/per-card noise layers."
    );
  }

  // 19. Zero-initialized KPI counter in raw HTML ("0 weeks open" share-preview bug)
  const zeroKpiRe = /data-(?:count|target|value)=["'][^"']+["'][^>]*>\s*0\s*</gi;
  for (const m of raw.matchAll(zeroKpiRe)) {
    report(
      "zero-initial-kpi",
      "KPI counter initialized to 0 in raw HTML",
      m.index,
      "Render the real final value in HTML so social share previews and no-JS renders show real data."
    );
  }

  // 20-22. Decoration Kit usage (only when the file uses .dk-field / .dk-h markup)
  const dkFields = [...raw.matchAll(/class(?:Name)?=["'][^"']*\bdk-field--([a-z]+)/g)];
  if (dkFields.length > 0 && !/decoration:\s*field=/.test(raw)) {
    report(
      "decoration-without-reason",
      "Decoration Kit field used without a decoration: comment",
      dkFields[0].index,
      "Add {/* decoration: field=<id> (<why>) · headline=<id> (<why>) · proof=<id> (<why>) · layout=<id> */} above the hero."
    );
  }
  if (dkFields.length > 2) {
    report(
      "decoration-overuse",
      `Decoration Kit field used in ${dkFields.length} sections (max 2: hero + closing CTA)`,
      dkFields[2].index,
      "Keep full fields for the hero and the closing CTA; use construction lines, a thin grid or a panel frame in between."
    );
  }
  const stackedRe = /<h[1-3]\b[^>]*>(?:(?!<\/h[1-3]>)[\s\S])*?\bdk-(?:mute|serif)\b(?:(?!<\/h[1-3]>)[\s\S])*?(?:\bdk-(?:serif|mute|objects)\b|<mark\b)(?:(?!<\/h[1-3]>)[\s\S])*?<\/h[1-3]>/gi;
  for (const m of raw.matchAll(stackedRe)) {
    const kinds = new Set([...m[0].matchAll(/\bdk-(mute|serif|objects)\b|<(mark)\b/g)].map((k) => k[1] || k[2]));
    if (kinds.size > 1) {
      report(
        "decoration-stacked-headline",
        "Two Decoration Kit headline treatments in one heading",
        m.index,
        "Use one treatment per headline (two-tone, serif phrase, objects or marker)."
      );
    }
  }

  return findings;
}

const { targets, family, json, allowDefaultFonts } = parseArgs(process.argv.slice(2));
if (targets.length === 0) {
  console.error("Usage: node scripts/craftui-check.mjs <file-or-dir> [--family swiss] [--json]");
  process.exit(2);
}

const allowedPatterns = FAMILY_ALLOWED_PATTERNS[family] ?? [];
const files = targets.flatMap(collectFiles);
const allFindings = files.flatMap((f) => auditFile(f, allowedPatterns, allowDefaultFonts));

if (json) {
  console.log(
    JSON.stringify(
      {
        family,
        allowedPatterns,
        filesScanned: files.length,
        slopCount: allFindings.length,
        passed: allFindings.length === 0,
        findings: allFindings,
      },
      null,
      2
    )
  );
} else if (allFindings.length === 0) {
  console.log(
    `✓ craftui check passed — 0 slop patterns detected across ${files.length} file(s) [family: ${family}]`
  );
} else {
  console.error(
    `✗ craftui check failed — ${allFindings.length} slop pattern(s) detected [family: ${family}]\n`
  );
  for (const f of allFindings) {
    console.error(`  ${path.relative(process.cwd(), f.file)}:${f.line} [${f.pattern}] ${f.label}`);
    console.error(`    → Fix: ${f.fix}`);
  }
}

process.exit(allFindings.length === 0 ? 0 : 1);
