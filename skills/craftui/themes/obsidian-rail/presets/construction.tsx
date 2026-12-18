"use client";

/**
 * Preset: Construction · craftui.design Decoration Kit · theme: Obsidian Rail
 * field=rule · headline=narrative · proof=window · layout=split
 * Fits: Operations or engineering tool with a concrete moment to tell.
 *
 * Reference code. Keep the field, headline treatment, proof type and layout;
 * replace every line of copy, the proof content and the sample photos for the brief.
 * The closing CTA repeats the hero field (bookend rule): no other section gets a full field.
 * Needs globals.css, lib/craftui-theme.ts and the UI kit from the Download Pack.
 */
import { ArrowRight } from "lucide-react";
import { ShadcnButton } from "@/components/ui/shadcn";
import { LaptopFrame } from "@/components/ui/device-mockup";
import { craftTheme as t } from "@/lib/craftui-theme";

const heading = {
  fontFamily: t.typography.headingFontVar,
  fontWeight: t.typography.headingWeight,
  letterSpacing: t.typography.headingTracking,
  lineHeight: t.typography.headingLineHeight,
};

const container = {
  maxWidth: "var(--dk-container, 1200px)",
  paddingInline: "var(--dk-gutter, 24px)",
};

const ROWS = [
  { name: "Invoice #2041", status: "Paid" },
  { name: "Invoice #2042", status: "Due Fri" },
  { name: "Invoice #2043", status: "Failed" },
  { name: "Invoice #2044", status: "Draft" },
];

// decoration: field=rule · headline=narrative · proof=window · layout=split · replace with the reason from your brief
export function ConstructionHero() {
  return (
    <section className="dk-section py-24 md:py-32" style={{ background: t.tokens.canvas, color: t.tokens.text }}>
      <div className="dk-field dk-field--rule" aria-hidden="true" />
      <div className="relative mx-auto" style={container}>
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div className="text-left">
          <div className="text-4xl md:text-6xl">
            <h1 className="dk-h dk-narrative" style={heading}>
              At 09:41 an invoice fails. <span className="dk-mute">Maya fixes it before 10.</span>
            </h1>
          </div>
          <p className="mt-5 text-lg max-w-md" style={{ color: t.tokens.muted }}>
            One sentence on what the product does for the reader, in their words.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ShadcnButton size="lg">
              Start free <ArrowRight className="size-4" aria-hidden="true" />
            </ShadcnButton>
            <ShadcnButton size="lg" variant="outline">See how it works</ShadcnButton>
          </div>
        </div>
        <LaptopFrame urlLabel="app.example.com" className="w-full">
          <div className="grid gap-2 p-4 text-left text-sm">
            {ROWS.map((row) => (
              <div key={row.name} className="flex items-center justify-between border px-3 py-2" style={{ borderColor: t.tokens.border, borderRadius: t.shape.inputRadius, background: t.tokens.surface }}>
                <span>{row.name}</span>
                <span className="tabular-nums" style={{ color: t.tokens.muted }}>{row.status}</span>
              </div>
            ))}
          </div>
        </LaptopFrame>
      </div>
      </div>
    </section>
  );
}

export function ConstructionClosingCta() {
  return (
    <section className="dk-section py-24 md:py-32" style={{ background: t.tokens.canvas, color: t.tokens.text }}>
      <div className="dk-field dk-field--rule" aria-hidden="true" />
      <div className="relative mx-auto" style={container}>
        <div className="mx-auto max-w-3xl text-center">
          <div className="text-4xl md:text-6xl">
            <h2 className="dk-h dk-narrative" style={heading}>
              Next time it fails, <span className="dk-mute">you hear first.</span>
            </h2>
          </div>
          <p className="mt-5 text-lg mx-auto max-w-xl" style={{ color: t.tokens.muted }}>
            One line that removes the last doubt: price, setup time, or what happens next.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            <ShadcnButton size="lg">
              Start free <ArrowRight className="size-4" aria-hidden="true" />
            </ShadcnButton>
            
          </div>
        </div>
      </div>
    </section>
  );
}
