"use client";

import Image from "next/image";
import { creatorName, sectionIds } from "@/data/content";
import { useLocale } from "@/contexts/LocaleContext";

function emphasizeVibeCoding(text: string) {
  const parts = text.split(/(vibe coding)/gi);
  return parts.map((part, i) =>
    part.toLowerCase() === "vibe coding" ? (
      <strong key={i} className="font-semibold text-ink">
        {part}
      </strong>
    ) : (
      <span key={i}>{part}</span>
    ),
  );
}

export function Hero() {
  const { t } = useLocale();

  return (
    <section
      id={sectionIds.home}
      className="scroll-mt-28 pt-32 pb-20 md:scroll-mt-24 md:pt-40 md:pb-28"
    >
      <div className="animate-fade-up max-w-3xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-subtle">
          {t.hero.kicker}
        </p>
        <div className="mt-6 flex min-w-0 items-center gap-5 sm:gap-8">
          <h1 className="min-w-0 flex-1 font-display text-[clamp(2.25rem,6vw,3.75rem)] font-semibold leading-[1.05] tracking-tight text-ink">
            {creatorName}
          </h1>
          <div className="relative h-[88px] w-[88px] shrink-0 overflow-hidden rounded-full border border-line bg-line shadow-sm ring-2 ring-white sm:h-[112px] sm:w-[112px]">
            <Image
              src="/images/avatar.png"
              alt={`${creatorName} portrait`}
              fill
              className="object-cover object-[center_25%]"
              sizes="112px"
              priority
            />
          </div>
        </div>
        <p className="mt-5 text-lg font-medium text-ink/90 md:text-xl">
          {t.hero.role}
        </p>
        <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-subtle md:text-lg">
          {t.hero.slogan}
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href={`#${sectionIds.works}`}
            className="inline-flex items-center justify-center rounded-full bg-ink px-7 py-3 text-sm font-semibold text-canvas transition-transform hover:-translate-y-0.5"
          >
            {t.hero.ctaWork}
          </a>
          <a
            href={`#${sectionIds.contact}`}
            className="inline-flex items-center justify-center rounded-full border border-line bg-white/70 px-7 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink/30"
          >
            {t.hero.ctaContact}
          </a>
        </div>

        <div className="mt-14 border-t border-line pt-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-subtle">
            {t.hero.bioHeading}
          </p>
          <div className="mt-6 space-y-5 text-[15px] leading-[1.85] text-ink/85 md:text-[17px]">
            {t.hero.bioParagraphs.map((para, i) => (
              <p key={i}>{emphasizeVibeCoding(para)}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
