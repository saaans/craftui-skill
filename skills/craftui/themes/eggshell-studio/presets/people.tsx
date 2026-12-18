"use client";

/**
 * Preset: People · craftui.design Decoration Kit · theme: Eggshell Studio
 * field=panel · headline=plain · proof=photo-cards · layout=split
 * Fits: Service where people are part of the value; needs a real photo.
 *
 * Reference code. Keep the field, headline treatment, proof type and layout;
 * replace every line of copy, the proof content and the sample photos for the brief.
 * The closing CTA repeats the hero field (bookend rule): no other section gets a full field.
 * Needs globals.css, lib/craftui-theme.ts and the UI kit from the Download Pack.
 *
 * Sample photos (replace with your own before launch):
 *   - Sample photo: Cherrydeck (@cherrydeck) on Unsplash, https://unsplash.com/photos/rMILC1PIwM0
 *   - Sample photo: Sable Flow (@sableflow) on Unsplash, https://unsplash.com/photos/T74mVg__F_k
 */
import { ArrowRight } from "lucide-react";
import { ShadcnButton } from "@/components/ui/shadcn";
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

const PEOPLE = [
  { name: "Maya Putri", role: "Account lead", photo: "https://images.unsplash.com/photo-1603201667141-5a2d4c673378?w=800&q=80&auto=format&fit=crop&ar=4:5", alt: "People sitting in front of laptop computers" },
  { name: "Daniel Okafor", role: "Support", photo: "https://images.unsplash.com/photo-1681949103006-70066fb25dfe?w=800&q=80&auto=format&fit=crop&ar=4:5", alt: "A group of people sitting around a white table" },
];

// decoration: field=panel · headline=plain · proof=photo-cards · layout=split · replace with the reason from your brief
export function PeopleHero() {
  return (
    <section className="dk-section py-24 md:py-32" style={{ background: t.tokens.canvas, color: t.tokens.text }}>
      <div className="dk-field dk-field--panel" aria-hidden="true" />
      <div className="relative mx-auto" style={container}>
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div className="text-left">
          <h1 className="dk-h text-4xl md:text-6xl" style={heading}>
            Every request in one queue.
          </h1>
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
        <div className="grid grid-cols-2 gap-4">
          {PEOPLE.map((p) => (
            <figure key={p.name} className="overflow-hidden border text-left" style={{ borderColor: t.tokens.border, borderRadius: t.shape.cardRadius, background: t.tokens.surface }}>
              <img src={p.photo} alt={p.alt} className="aspect-[4/5] w-full object-cover" />
              <figcaption className="p-3 text-sm">
                <p className="font-medium">{p.name}</p>
                <p style={{ color: t.tokens.muted }}>{p.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
      </div>
    </section>
  );
}

export function PeopleClosingCta() {
  return (
    <section className="dk-section py-24 md:py-32" style={{ background: t.tokens.canvas, color: t.tokens.text }}>
      <div className="dk-field dk-field--panel" aria-hidden="true" />
      <div className="relative mx-auto" style={container}>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="dk-h text-4xl md:text-6xl" style={heading}>
            Start with your own queue.
          </h2>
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
