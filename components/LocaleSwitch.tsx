"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { usePathname, useRouter } from "@/i18n/navigation";
import { localeLabels, routing } from "@/i18n/routing";
import "flag-icons/css/flag-icons.min.css";

const localeFlags: Record<string, string> = {
  en: "us",
  fr: "fr",
};

export default function LocaleSwitch() {
  const t = useTranslations("Header");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [open, setOpen] = useState(false);

  if (routing.locales.length < 2) return null;

  const qs = searchParams.toString();

  function switchLocale(next: string) {
    setOpen(false);
    const href = qs ? `${pathname}?${qs}` : pathname;
    router.replace(href, { locale: next });
  }

  return (
    <div className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t("language")}
        onClick={() => setOpen((value) => !value)}
        className="flex items-center gap-2 rounded-full border border-line bg-paper-raised px-3 py-1.5 text-xs font-semibold tracking-wide text-ink"
      >
        <span className={`fi fi-${localeFlags[locale] ?? "us"}`}></span>
        <span>{(localeLabels[locale] ?? locale).slice(0, 2).toUpperCase()}</span>
      </button>
      {open && (
        <>
          <button type="button" aria-label={t("closeMenu")} className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <ul
            role="listbox"
            className="absolute right-0 z-50 mt-2 w-36 overflow-hidden rounded-xl border border-line bg-paper-raised py-1 shadow-sm"
          >
            {routing.locales.map((code) => (
              <li key={code}>
                <button
                  type="button"
                  role="option"
                  aria-selected={code === locale}
                  onClick={() => switchLocale(code)}
                  className={`flex items-center gap-2 w-full px-3 py-2 text-left text-sm ${
                    code === locale ? "bg-brand-soft text-brand-strong" : "text-ink"
                  }`}
                >
                  <span className={`fi fi-${localeFlags[code] ?? "us"}`}></span>
                  <span>{localeLabels[code] ?? code}</span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
