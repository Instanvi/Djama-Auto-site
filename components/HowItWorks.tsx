import { getTranslations } from "next-intl/server";
import { MagnifyingGlass, Calculator, Phone } from "@phosphor-icons/react/dist/ssr";

const steps = [
  ["01", "step1Title", "step1Body", MagnifyingGlass],
  ["02", "step2Title", "step2Body", Calculator],
  ["03", "step3Title", "step3Body", Phone],
] as const;

export default async function HowItWorks() {
  const t = await getTranslations("How");

  return (
    <section id="how" className="relative mx-auto max-w-6xl scroll-mt-20 bg-paper-raised px-4 py-16 sm:px-6">
      {/* Decorative background */}
      <div className="absolute left-0 top-0 h-64 w-64 rounded-full bg-brand/5 blur-3xl" />
      
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">{t("eyebrow")}</p>
      <h2 className="mt-3 max-w-md text-3xl font-semibold tracking-tight text-ink">{t("title")}</h2>
      <ol className="mt-10 grid gap-6 md:grid-cols-3">
        {steps.map(([number, title, body, Icon]) => (
          <li key={number} className="rounded-2xl border border-line bg-paper p-6 transition-all hover:border-brand/20 hover:shadow-lg">
            <div className="flex items-center gap-3">
              <Icon weight="duotone" className="h-6 w-6 text-brand opacity-80" />
              <p className="text-sm font-semibold text-accent">{number}</p>
            </div>
            <h3 className="mt-4 text-xl font-semibold text-ink">{t(title)}</h3>
            <p className="mt-2 text-sm leading-6 text-muted">{t(body)}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
