"use client";

import { useLocale } from "@/contexts/LocaleContext";

export function Footer() {
  const { t } = useLocale();

  return (
    <footer className="border-t border-line py-12">
      <p className="text-center text-[12px] tracking-wide text-subtle">{t.footer.note}</p>
    </footer>
  );
}
