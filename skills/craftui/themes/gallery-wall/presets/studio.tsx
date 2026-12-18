"use client";

/**
 * Preset: Studio · craftui.design Decoration Kit · theme: Gallery Wall
 * field=none · headline=serif · proof=photo-hero · layout=center
 * Fits: Photographer, hotel, food, property: the photo is the product.
 *
 * Reference code. Keep the field, headline treatment, proof type and layout;
 * replace every line of copy, the proof content and the sample photos for the brief.
 * The closing CTA repeats the hero field (bookend rule): no other section gets a full field.
 * Needs globals.css, lib/craftui-theme.ts and the UI kit from the Download Pack.
 *
 * Sample photos (replace with your own before launch):
 *   - Sample photo: Clay Banks (@claybanks) on Unsplash, https://unsplash.com/photos/IE0m2PUI4Fg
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

// decoration: field=none · headline=serif · proof=photo-hero · layout=center · replace with the reason from your brief
export function StudioHero() {
  return (
    <section className="dk-section py-24 md:py-32" style={{ background: t.tokens.canvas, color: t.tokens.text }}>
      
      <div className="relative mx-auto" style={container}>
      <div className="mx-auto max-w-3xl text-center">
          <h1 className="dk-h text-4xl md:text-6xl" style={heading}>
            A calmer way to <span className="dk-serif">run the week</span>.
          </h1>
          <p className="mt-5 text-lg mx-auto max-w-xl" style={{ color: t.tokens.muted }}>
            One sentence on what the product does for the reader, in their words.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            <ShadcnButton size="lg">
              Start free <ArrowRight className="size-4" aria-hidden="true" />
            </ShadcnButton>
            <ShadcnButton size="lg" variant="outline">See how it works</ShadcnButton>
          </div>
        </div>
      <div className="mx-auto mt-14 max-w-4xl">
        <img
          src="https://images.unsplash.com/photo-1774199496664-a9690967be5a?w=2000&q=80&auto=format&fit=crop&ar=16:9"
          alt="Modern living room with fireplace and large windows"
          className="aspect-[16/9] w-full object-cover"
          style={{ borderRadius: t.shape.cardRadius }}
        />
      </div>
      </div>
    </section>
  );
}

export function StudioClosingCta() {
  return (
    <section className="dk-section py-24 md:py-32" style={{ background: t.tokens.canvas, color: t.tokens.text }}>
      
      <div className="relative mx-auto" style={container}>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="dk-h text-4xl md:text-6xl" style={heading}>
            Give your week <span className="dk-serif">some room</span>.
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
