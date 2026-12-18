"use client";

/* lib/craftui-theme.ts - craftui.design (Eggshell Studio). Every value reads a CSS variable from globals.css. */
import { useEffect, useState } from "react";

export type ViewportMode = "desktop" | "tablet" | "mobile";
export type BlockId = string;

export const craftTheme = {
  id: "gallery-variant",
  name: "Eggshell Studio",
  shortName: "Eggshell",
  glassEffect: false,
  tokens: {
    canvas: "var(--bg)",
    surface: "var(--surface)",
    surfaceHover: "var(--muted-surface)",
    border: "var(--border)",
    text: "var(--text)",
    muted: "var(--muted)",
    accent: "var(--accent)",
    accentText: "var(--primary-foreground)",
    accentBg: "var(--primary-bg)",
    accentBorder: "var(--primary-border)",
    badgeBg: "var(--badge-bg)",
    badgeText: "var(--badge-foreground)",
    statusPositiveBg: "var(--positive-bg)",
    statusPositiveText: "var(--positive-foreground)",
    topHighlight: "var(--card-shadow)",
    isDark: false,
  },
  typography: {
    headingFontVar: "var(--font-heading)",
    bodyFontVar: "var(--font-body)",
    monoFontVar: "var(--font-mono)",
    headingWeight: "300",
    headingTracking: "-0.02em",
    headingLineHeight: "var(--lh-heading)",
    bodyLineHeight: "var(--lh-body)",
  },
  shape: {
    cardRadius: "var(--radius-card)",
    buttonRadius: "var(--radius-btn)",
    inputRadius: "var(--radius-input)",
    badgeRadius: "var(--radius-badge)",
  },
};

export type SignatureTheme = typeof craftTheme;

/** desktop >= 1024px, tablet 640-1023px, mobile < 640px. */
export function useViewport(): ViewportMode {
  const [viewport, setViewport] = useState<ViewportMode>("desktop");
  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 639px)");
    const tablet = window.matchMedia("(max-width: 1023px)");
    const update = () => setViewport(mobile.matches ? "mobile" : tablet.matches ? "tablet" : "desktop");
    update();
    mobile.addEventListener("change", update);
    tablet.addEventListener("change", update);
    return () => {
      mobile.removeEventListener("change", update);
      tablet.removeEventListener("change", update);
    };
  }, []);
  return viewport;
}
