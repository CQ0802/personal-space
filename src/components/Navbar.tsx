"use client";

import { useLocale } from "@/contexts/LocaleContext";
import { creatorName, sectionIds } from "@/data/content";
import Link from "next/link";

export function Navbar() {
  const { locale, setLocale, t } = useLocale();

  const links = [
    { key: "home" as const, href: `#${sectionIds.home}` },
    { key: "about" as const, href: `#${sectionIds.about}` },
    { key: "content" as const, href: `#${sectionIds.content}` },
    { key: "works" as const, href: `#${sectionIds.works}` },
    { key: "contact" as const, href: `#${sectionIds.contact}` },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/80 bg-canvas/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-4 md:px-8">
        <Link
          href={`#${sectionIds.home}`}
          className="shrink-0 font-display text-sm font-semibold tracking-tight text-ink transition-opacity hover:opacity-60"
        >
          {creatorName}
        </Link>

        <nav
          className="hidden min-w-0 flex-1 items-center justify-center gap-1 md:flex md:gap-5"
          aria-label="Primary"
        >
          {links.map(({ key, href }) => (
            <a
              key={key}
              href={href}
              className="text-[13px] font-medium text-subtle transition-colors hover:text-ink"
            >
              {t.nav[key]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div
            className="flex rounded-full border border-line bg-white/60 p-0.5 text-[11px] font-semibold tracking-wide text-subtle"
            role="group"
            aria-label="Language"
          >
            <button
              type="button"
              onClick={() => setLocale("en")}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                locale === "en"
                  ? "bg-ink text-canvas"
                  : "hover:text-ink"
              }`}
            >
              {t.localeToggle.en}
            </button>
            <button
              type="button"
              onClick={() => setLocale("zh")}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                locale === "zh"
                  ? "bg-ink text-canvas"
                  : "hover:text-ink"
              }`}
            >
              {t.localeToggle.zh}
            </button>
          </div>
        </div>
      </div>

      <nav
        className="flex border-t border-line/60 bg-canvas/90 px-5 pb-3 pt-2 md:hidden"
        aria-label="Mobile primary"
      >
        <div className="flex w-full gap-4 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {links.map(({ key, href }) => (
            <a
              key={key}
              href={href}
              className="shrink-0 text-[12px] font-medium text-subtle whitespace-nowrap transition-colors hover:text-ink"
            >
              {t.nav[key]}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
