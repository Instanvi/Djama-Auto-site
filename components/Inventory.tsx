"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { cars } from "@/data/cars";
import { formatFcfa } from "@/lib/format";
import { useFleetFilters } from "@/lib/useFleetFilters";
import { Link } from "@/i18n/navigation";

export default function Inventory() {
  const t = useTranslations("Inventory");
  const specs = useTranslations("Specs");
  const locale = useLocale();
  const { make, model, q, setFilters } = useFleetFilters();

  const makes = [...new Set(cars.map((car) => car.make))];
  const models = [
    ...new Set(cars.filter((car) => !make || car.make === make).map((car) => car.model)),
  ];

  const visible = cars.filter((car) => {
    if (make && car.make !== make) return false;
    if (model && car.model !== model) return false;
    if (!q.trim()) return true;
    const haystack = `${car.make} ${car.model} ${car.year}`.toLowerCase();
    return haystack.includes(q.trim().toLowerCase());
  });

  return (
    <section id="inventory" className="relative mx-auto max-w-6xl scroll-mt-20 px-4 py-16 pb-16 sm:px-6">
      {/* Decorative background */}
      <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-accent/5 blur-3xl" />
      
      <div className="relative z-10 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight text-ink">{t("title")}</h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-muted">{t("subtitle")}</p>
        </div>
        <p className="text-sm text-muted">{t("results", { count: visible.length })}</p>
      </div>

      <div className="relative z-10 mt-6 grid gap-3 sm:grid-cols-3">
        <label className="text-sm font-medium text-ink">
          {t("searchLabel")}
          <input
            value={q}
            onChange={(event) => setFilters({ q: event.target.value })}
            placeholder={t("searchPlaceholder")}
            className="mt-1 w-full rounded-xl border border-line bg-paper-raised px-3 py-2.5"
          />
        </label>
        <label className="text-sm font-medium text-ink">
          {t("make")}
          <select
            value={make}
            onChange={(event) => setFilters({ make: event.target.value, model: "" })}
            className="mt-1 w-full rounded-xl border border-line bg-paper-raised px-3 py-2.5"
          >
            <option value="">{t("all")}</option>
            {makes.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm font-medium text-ink">
          {t("model")}
          <select
            value={models.includes(model) ? model : ""}
            onChange={(event) => setFilters({ model: event.target.value })}
            className="mt-1 w-full rounded-xl border border-line bg-paper-raised px-3 py-2.5"
          >
            <option value="">{t("all")}</option>
            {models.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      </div>

      {visible.length === 0 ? (
        <p className="relative z-10 mt-10 text-muted">{t("empty")}</p>
      ) : (
        <ul className="relative z-10 mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((car) => (
            <li key={car.slug}>
              <Link
                href={`/voitures/${car.slug}`}
                className="group block overflow-hidden rounded-2xl border border-line bg-paper-raised transition-all hover:border-brand/20 hover:shadow-lg"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={car.images[0]}
                    alt={`${car.year} ${car.make} ${car.model}`}
                    fill
                    className="object-cover transition duration-300 group-hover:scale-[1.02]"
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  />
                </div>
                <div className="p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-brand">
                    {car.year} · {specs(car.transmission)}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-ink">
                    {car.make} {car.model}
                  </h3>
                  <p className="mt-3 text-xs uppercase tracking-wide text-muted">{t("priceLabel")}</p>
                  <p className="text-lg font-semibold text-ink">{formatFcfa(car.priceFcfa, locale)}</p>
                  <p className="mt-3 text-sm font-medium text-accent">{t("view")}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
