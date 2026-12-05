"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { cars, getMakes } from "@/data/cars";
import { useFleetFilters } from "@/lib/useFleetFilters";

export default function Hero() {
  const t = useTranslations("Hero");
  const { make, q, setFilters } = useFleetFilters();
  const hero = cars.find((car) => car.make === "Mercedes-Benz") ?? cars[0];

  function scrollToFleet() {
    document.getElementById("inventory")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <section className="relative min-h-[70vh] overflow-hidden bg-ink text-on-accent">
      <Image
        src={hero.images[0]}
        alt={`${hero.year} ${hero.make} ${hero.model}`}
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-logo-ground/80 via-logo-ground/55 to-logo-ground/20" />
      <div className="relative mx-auto flex min-h-[70vh] max-w-6xl flex-col justify-end px-4 py-16 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sheet-label">{t("eyebrow")}</p>
        <h1 className="mt-4 max-w-xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
          {t("title")}
          <span className="mt-2 block text-sheet-label">{t("titleEm")}</span>
        </h1>
        <p className="mt-5 max-w-lg text-base leading-7 text-paper">{t("subtitle")}</p>

        <form
          className="mt-8 max-w-xl"
          onSubmit={(event) => {
            event.preventDefault();
            scrollToFleet();
          }}
        >
          <label className="block text-sm font-medium text-paper" htmlFor="fleet-search">
            {t("searchLabel")}
          </label>
          <input
            id="fleet-search"
            value={q}
            onChange={(event) => setFilters({ q: event.target.value })}
            placeholder={t("searchPlaceholder")}
            className="mt-2 w-full rounded-full border border-line bg-paper-raised px-5 py-3 text-ink"
          />
        </form>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setFilters({ make: "", model: "" });
              scrollToFleet();
            }}
            className={`rounded-full px-4 py-2 text-sm ${
              make ? "bg-paper/15 text-paper" : "bg-paper-raised text-ink"
            }`}
          >
            {t("allMakes")}
          </button>
          {getMakes().map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => {
                setFilters({ make: item, model: "" });
                scrollToFleet();
              }}
              className={`rounded-full px-4 py-2 text-sm ${
                make === item ? "bg-brand text-on-brand" : "bg-paper/15 text-paper"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
        <p className="mt-6 max-w-lg text-xs leading-5 text-sheet-muted">{t("demoNote")}</p>
      </div>
    </section>
  );
}
