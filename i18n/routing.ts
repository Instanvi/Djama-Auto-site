import { defineRouting } from "next-intl/routing";

/**
 * Same next-intl setup as kasongo-site and ntigi-site.
 * English is the only catalog for now. To add French later:
 * 1. Add "fr" to `locales` below.
 * 2. Create messages/fr.json with the same keys as messages/en.json.
 * The header language menu reads `locales`, so the French option appears on its own.
 */
export const routing = defineRouting({
  locales: ["en", "fr"],
  defaultLocale: "en",
  localeDetection: true,
});

export const localeLabels: Record<string, string> = {
  en: "English",
  fr: "Français",
};
