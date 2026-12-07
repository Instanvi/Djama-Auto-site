"use client";

import { useState } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import type { Car } from "@/data/cars";
import { formatEngine, formatFcfa, formatKm } from "@/lib/format";
import { Link } from "@/i18n/navigation";
import ContactModal from "./ContactModal";
import CostSheet from "./CostSheet";

export default function CarDetail({ car }: { car: Car }) {
  const t = useTranslations("Detail");
  const specs = useTranslations("Specs");
  const blurbs = useTranslations("Cars");
  const locale = useLocale();
  const [photo, setPhoto] = useState(0);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  const rows = [
    [specs("year"), String(car.year)],
    [specs("engine"), formatEngine(car.engineCc, locale)],
    [specs("transmission"), specs(normalizeValue(car.transmission))],
    [specs("fuel"), specs(normalizeValue(car.fuel))],
    [specs("mileage"), formatKm(car.mileageKm, locale)],
    [specs("condition"), specs(normalizeValue(car.condition))],
    [specs("fiscalHp"), `${car.fiscalHp} ${specs("fiscalUnit")}`],
  ] as const;

  // Normalize French/capitalized values to lowercase for translation keys
  function normalizeValue(value: string): string {
    const normalized = value.toLowerCase();
    // Map French values to English keys
    const mapping: Record<string, string> = {
      'automatique': 'automatic',
      'manuelle': 'manual',
      'essence': 'petrol',
      'diesel': 'diesel',
      'hybride': 'hybrid',
      'occasion': 'used',
    };
    return mapping[normalized] || normalized;
  }

  return (
    <article className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <Link href="/#inventory" className="text-sm font-medium text-brand">
        {t("back")}
      </Link>
      <div className="mt-6 grid items-start gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(18rem,0.8fr)]">
        <div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-line">
            <Image
              src={car.images[photo] ?? car.images[0]}
              alt={`${car.year} ${car.make} ${car.model}`}
              fill
              priority
              className="object-cover"
              sizes="(min-width: 1024px) 60vw, 100vw"
            />
          </div>
          {car.images.length > 1 && (
            <div className="mt-3 flex gap-3">
              {car.images.map((src, index) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setPhoto(index)}
                  aria-label={`${t("gallery")} ${index + 1}`}
                  className={`relative h-16 w-24 overflow-hidden rounded-lg border ${
                    photo === index ? "border-brand" : "border-line"
                  }`}
                >
                  <Image src={src} alt="" fill className="object-cover" sizes="96px" />
                </button>
              ))}
            </div>
          )}
          <p className="mt-6 max-w-xl text-base leading-7 text-muted">
            {blurbs.has(`${car.slug}.blurb`)
              ? blurbs(`${car.slug}.blurb`)
              : `${car.year} ${car.make} ${car.model} with ${formatKm(car.mileageKm, locale)} on the odometer. ${specs(normalizeValue(car.transmission))} transmission, ${specs(normalizeValue(car.fuel))} engine.`}
          </p>
          <p className="mt-3 text-xs text-muted">{t("demoNote")}</p>
        </div>

        <aside className="rounded-2xl border border-line bg-paper-raised p-6 lg:sticky lg:top-24">
          <p className="text-sm font-medium text-brand">{car.make}</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-ink">
            {car.model}
            <span className="text-muted"> {car.year}</span>
          </h1>
          <dl className="mt-6 divide-y divide-line">
            {rows.map(([label, value]) => (
              <div key={label} className="flex items-baseline justify-between gap-4 py-2.5 text-sm">
                <dt className="text-muted">{label}</dt>
                <dd className="text-right font-medium text-ink">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-xs uppercase tracking-wide text-muted">{t("priceLabel")}</p>
          <p className="text-2xl font-semibold text-ink">{formatFcfa(car.priceFcfa, locale)}</p>
          <p className="mt-1 text-sm text-muted">{t("priceHint")}</p>
          <button
            type="button"
            onClick={() => setSheetOpen(true)}
            className="mt-6 w-full rounded-full bg-accent px-4 py-3 text-sm font-semibold text-on-accent hover:bg-accent-strong"
          >
            {t("calculate")}
          </button>
          <button
            type="button"
            onClick={() => setContactOpen(true)}
            className="mt-3 w-full rounded-full border border-ink px-4 py-3 text-sm font-semibold text-ink"
          >
            {t("contact")}
          </button>
        </aside>
      </div>

      <CostSheet car={sheetOpen ? car : null} onClose={() => setSheetOpen(false)} />
      <ContactModal car={car} open={contactOpen} onClose={() => setContactOpen(false)} />
    </article>
  );
}
