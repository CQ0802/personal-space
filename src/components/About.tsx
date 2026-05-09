"use client";

import { useLocale } from "@/contexts/LocaleContext";
import { sectionIds } from "@/data/content";
import { Reveal } from "@/components/Reveal";

export function About() {
  const { t } = useLocale();

  return (
    <section
      id={sectionIds.about}
      className="scroll-mt-28 border-t border-line py-20 md:scroll-mt-24 md:py-28"
    >
      <Reveal>
        <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-subtle">
          {t.about.sectionLabel}
        </p>
        <h2 className="mt-8 font-display text-2xl font-semibold leading-snug tracking-tight text-ink md:text-3xl md:leading-snug">
          {t.about.lead}
        </h2>
        <div className="mt-12 space-y-6 text-[17px] leading-[1.85] text-ink/85 md:text-lg">
          {t.about.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
