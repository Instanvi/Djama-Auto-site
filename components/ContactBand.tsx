"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import ContactModal from "./ContactModal";

export default function ContactBand() {
  const t = useTranslations("ContactBand");
  const [open, setOpen] = useState(false);

  return (
    <section id="contact" className="relative scroll-mt-20 overflow-hidden border-t border-line bg-brand-soft">
      {/* Decorative background */}
      <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-brand/10 blur-3xl" />
      
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">{t("eyebrow")}</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink">{t("title")}</h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-muted">{t("body")}</p>
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-on-accent transition-colors hover:bg-accent-strong"
        >
          {t("button")}
        </button>
      </div>
      <ContactModal car={null} open={open} onClose={() => setOpen(false)} />
    </section>
  );
}
