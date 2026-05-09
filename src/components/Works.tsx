"use client";

import { useLocale } from "@/contexts/LocaleContext";
import { sectionIds } from "@/data/content";
import { Reveal } from "@/components/Reveal";

export function Works() {
  const { t } = useLocale();

  return (
    <section
      id={sectionIds.works}
      className="scroll-mt-28 border-t border-line py-20 md:scroll-mt-24 md:py-28"
    >
      <Reveal>
        <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-subtle">
          {t.works.sectionLabel}
        </p>
        <h2 className="mt-8 font-display text-2xl font-semibold tracking-tight text-ink md:text-3xl">
          {t.works.title}
        </h2>
        <p className="mt-12 font-display text-xl text-subtle md:text-2xl">
          {t.works.comingSoon}
        </p>
      </Reveal>
    </section>
  );
}
