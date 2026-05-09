"use client";

import { useLocale } from "@/contexts/LocaleContext";
import { sectionIds, socialUrls } from "@/data/content";
import { Reveal } from "@/components/Reveal";

function linkDisplay(href: string) {
  if (href.startsWith("mailto:")) return href.slice("mailto:".length);
  try {
    const u = new URL(href);
    if (u.hostname === "github.com" && (u.pathname === "/" || u.pathname === "")) {
      return "github.com";
    }
    return u.hostname.replace(/^www\./, "") + u.pathname.replace(/\/$/, "") || href;
  } catch {
    return href;
  }
}

export function Contact() {
  const { t } = useLocale();

  const rows = [
    { label: t.contact.labels.email, href: socialUrls.email },
    { label: t.contact.labels.github, href: socialUrls.github },
  ];

  return (
    <section
      id={sectionIds.contact}
      className="scroll-mt-28 border-t border-line py-20 md:scroll-mt-24 md:py-28"
    >
      <Reveal>
        <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-subtle">
          {t.contact.sectionLabel}
        </p>
        <h2 className="mt-10 font-display text-3xl font-semibold tracking-tight text-ink md:text-5xl md:leading-[1.05]">
          {t.contact.titleLine1}
        </h2>
        <p className="mt-6 font-display text-xl font-semibold uppercase tracking-[0.12em] text-ink md:text-2xl">
          {t.contact.titleLine2}
        </p>
      </Reveal>

      <Reveal delayMs={100}>
        <ul className="mt-16 max-w-lg space-y-6">
          {rows.map((row) => (
            <li
              key={row.label}
              className="flex items-center justify-between gap-4 border-b border-line pb-5"
            >
              <span className="text-sm font-semibold text-subtle">
                {row.label}
              </span>
              <a
                href={row.href}
                {...(row.href.startsWith("mailto:")
                  ? {}
                  : { target: "_blank", rel: "noopener noreferrer" })}
                className="max-w-[55%] text-right text-sm font-semibold text-ink underline decoration-line underline-offset-[6px] transition-colors hover:text-accent break-all"
              >
                {linkDisplay(row.href)}
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
