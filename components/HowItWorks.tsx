import { getTranslations } from "next-intl/server";

const steps = [
  ["01", "step1Title", "step1Body"],
  ["02", "step2Title", "step2Body"],
  ["03", "step3Title", "step3Body"],
] as const;

export default async function HowItWorks() {
  const t = await getTranslations("How");

  return (
    <section id="how" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">{t("eyebrow")}</p>
      <h2 className="mt-3 max-w-md text-3xl font-semibold tracking-tight text-ink">{t("title")}</h2>
      <ol className="mt-10 grid gap-6 md:grid-cols-3">
        {steps.map(([number, title, body]) => (
          <li key={number} className="rounded-2xl border border-line bg-paper-raised p-6">
            <p className="text-sm font-semibold text-accent">{number}</p>
            <h3 className="mt-4 text-xl font-semibold text-ink">{t(title)}</h3>
            <p className="mt-2 text-sm leading-6 text-muted">{t(body)}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
