"use client";

import { useLocale, useTranslations } from "next-intl";
import type { Car } from "@/data/cars";
import { estimateCar } from "@/lib/estimate";
import { formatEngine, formatFcfa, formatFx, formatPercent, formatSheetDate, formatUsd } from "@/lib/format";
import Dialog from "./Dialog";

type CostSheetProps = {
  car: Car | null;
  onClose: () => void;
};

export default function CostSheet({ car, onClose }: CostSheetProps) {
  const t = useTranslations("Sheet");
  const lines = useTranslations("Lines");
  const locale = useLocale();

  const estimate = car ? estimateCar(car) : null;

  if (!car || !estimate) return null;

  // Group line items for better visual organization
  const vehicleAndFreight = estimate.lines.filter((l) => ["vehicle", "freight"].includes(l.id));
  const taxes = estimate.lines.filter((l) =>
    ["duty", "excise", "exciseCentimes", "vat", "verification"].includes(l.id)
  );
  const fees = estimate.lines.filter((l) => ["port", "transit"].includes(l.id));

  const taxTotal = taxes.reduce((sum, line) => sum + line.amount, 0);
  const feesTotal = fees.reduce((sum, line) => sum + line.amount, 0);

  return (
    <Dialog
      open={true}
      onClose={onClose}
      closeLabel={t("close")}
      labelledBy="cost-sheet-title"
      panelClassName="max-h-[94vh] w-full max-w-2xl overflow-hidden rounded-2xl bg-sheet text-paper shadow-2xl"
    >
      <div className="relative flex max-h-[94vh] flex-col">
        {/* Header - Fixed */}
        <div className="relative shrink-0 border-b border-sheet-line/50 bg-sheet-raised px-6 py-5 sm:px-8 sm:py-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-sheet-label">
                {t("kicker")}
              </p>
              <h2 id="cost-sheet-title" className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                {car.year} {car.make} {car.model}
              </h2>
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-sheet-muted">
                <span className="flex items-center gap-1.5">
                  <svg className="h-4 w-4 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  {formatEngine(car.engineCc, locale)}
                </span>
                <span className="flex items-center gap-1.5">
                  <svg className="h-4 w-4 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {formatFx(estimate.fcfaPerUsd, locale)}
                </span>
                <span className="flex items-center gap-1.5">
                  <svg className="h-4 w-4 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {formatSheetDate(estimate.asOf, locale)}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="shrink-0 rounded-lg p-2 text-sheet-muted transition-colors hover:bg-sheet-line/50 hover:text-paper"
              aria-label={t("close")}
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8">
          {/* Vehicle & Freight Section */}
          <div className="rounded-xl bg-sheet-raised/50 p-5 ring-1 ring-sheet-line/50">
            <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-sheet-label">Base Cost</h3>
            <div className="space-y-3">
              {vehicleAndFreight.map((line) => (
                <div key={line.id} className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className={`h-2 w-2 rounded-full ${line.id === "vehicle" ? "bg-sheet-label" : "bg-sheet-muted"}`} />
                    <span className="font-medium">{lines(line.id)}</span>
                  </div>
                  <span className="text-lg font-semibold tabular-nums">{formatFcfa(line.amount, locale)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Taxes Section */}
          <div className="mt-5 rounded-xl bg-sheet-raised/50 p-5 ring-1 ring-sheet-line/50">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-sheet-label">Taxes & Duties</h3>
              <span className="text-sm font-semibold text-sheet-label">{formatFcfa(taxTotal, locale)}</span>
            </div>
            <div className="space-y-3">
              {taxes.map((line) => (
                <div key={line.id} className="flex items-baseline justify-between gap-4 text-sm">
                  <div className="flex flex-1 items-baseline gap-2">
                    <span className="font-medium">{lines(line.id)}</span>
                    <span className="text-xs text-sheet-muted">
                      {line.kind === "percent" && line.rate !== null
                        ? `(${formatPercent(line.rate, locale)})`
                        : line.kind === "flat"
                          ? `(${t("flat")})`
                          : ""}
                    </span>
                  </div>
                  <span className="font-semibold tabular-nums">
                    {line.amount > 0 ? formatFcfa(line.amount, locale) : "—"}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Fees Section */}
          <div className="mt-5 rounded-xl bg-sheet-raised/50 p-5 ring-1 ring-sheet-line/50">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-sheet-label">Service Fees</h3>
              <span className="text-sm font-semibold text-sheet-label">{formatFcfa(feesTotal, locale)}</span>
            </div>
            <div className="space-y-3">
              {fees.map((line) => (
                <div key={line.id} className="flex items-baseline justify-between gap-4 text-sm">
                  <span className="font-medium">{lines(line.id)}</span>
                  <span className="font-semibold tabular-nums">{formatFcfa(line.amount, locale)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer - Fixed */}
        <div className="shrink-0 border-t border-sheet-line/50 bg-sheet-raised px-6 py-5 sm:px-8 sm:py-6">
          {/* Total */}
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-sheet-label">{t("total")}</p>
              <p className="mt-1 text-xs text-sheet-muted">{t("watermark")}</p>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-accent sm:text-4xl">{formatFcfa(estimate.totalFcfa, locale)}</p>
              <p className="mt-1.5 text-sm font-medium text-sheet-muted">{formatUsd(estimate.totalUsd, locale)}</p>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="rounded-lg bg-sheet/60 p-4 ring-1 ring-sheet-line/30">
            <div className="flex gap-3">
              <svg className="mt-0.5 h-5 w-5 shrink-0 text-sheet-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-xs leading-relaxed text-sheet-muted">{t("disclaimer")}</p>
            </div>
          </div>

          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            className="mt-5 w-full rounded-xl bg-accent px-5 py-3 font-semibold text-on-accent transition-colors hover:bg-accent-strong"
          >
            {t("close")}
          </button>
        </div>
      </div>
    </Dialog>
  );
}
