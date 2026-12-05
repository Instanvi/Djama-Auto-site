export function formatFcfa(amount: number, locale: string): string {
  const formatted = new Intl.NumberFormat(locale === "fr" ? "fr-FR" : "en-US", {
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
  return `${formatted} FCFA`;
}

export function formatUsd(amount: number, locale: string): string {
  const formatted = new Intl.NumberFormat(locale === "fr" ? "fr-FR" : "en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
  return locale === "fr" ? `≈ ${formatted} USD` : `≈ $${formatted} USD`;
}

export function formatPercent(rate: number, locale: string): string {
  return new Intl.NumberFormat(locale === "fr" ? "fr-FR" : "en-US", {
    style: "percent",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(rate);
}

export function formatEngine(cc: number, locale: string): string {
  const formatted = new Intl.NumberFormat(locale === "fr" ? "fr-FR" : "en-US").format(cc);
  return locale === "fr" ? `${formatted} cm³` : `${formatted} cc`;
}

export function formatKm(km: number, locale: string): string {
  const formatted = new Intl.NumberFormat(locale === "fr" ? "fr-FR" : "en-US").format(km);
  return `${formatted} km`;
}

const MONTHS: Record<string, string[]> = {
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  fr: ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."],
};

export function formatSheetDate(iso: string, locale: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  const names = MONTHS[locale] ?? MONTHS.en;
  return `${day} ${names[month - 1]} ${year}`;
}

export function formatFx(fcfaPerUsd: number, locale: string): string {
  const formatted = new Intl.NumberFormat(locale === "fr" ? "fr-FR" : "en-US").format(fcfaPerUsd);
  return `1 USD = ${formatted} FCFA`;
}
