"use client";

import { useLocale } from "@/contexts/LocaleContext";
import { sectionIds } from "@/data/content";
import { Reveal } from "@/components/Reveal";

export function ContentPillars() {
  const { t } = useLocale();

  return (
    <section
      id={sectionIds.content}
      className="scroll-mt-28 border-t border-line py-20 md:scroll-mt-24 md:py-28"
    >
      <Reveal>
        <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-subtle">
          {t.pillars.sectionLabel}
        </p>
        <h2 className="mt-8 font-display text-2xl font-semibold tracking-tight text-ink md:text-3xl">
          {t.pillars.title}
        </h2>
      </Reveal>

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {t.pillars.items.map((item, index) => (
          <Reveal key={item.title} delayMs={index * 60}>
            <article className="group flex h-full flex-col rounded-2xl border border-line bg-white/60 p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-ink/15 hover:shadow-md">
              <h3 className="font-display text-lg font-semibold text-ink">
                {item.title}
              </h3>
              <p className="mt-4 flex-1 text-[15px] leading-relaxed text-subtle">
                {item.description}
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-line bg-canvas px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-ink/70"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
