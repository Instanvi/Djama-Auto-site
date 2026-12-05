import { getTranslations } from "next-intl/server";
import { CurrencyCircleDollar, Handshake, TruckTrailer, MapPin } from "@phosphor-icons/react/dist/ssr";

const reasons = [
  ["transparentTitle", "transparentBody", CurrencyCircleDollar],
  ["supportTitle", "supportBody", Handshake],
  ["logisticsTitle", "logisticsBody", TruckTrailer],
  ["localTitle", "localBody", MapPin],
] as const;

export default async function WhyChoose() {
  const t = await getTranslations("WhyChoose");

  return (
    <section className="relative overflow-hidden bg-brand px-4 py-16 sm:px-6">
      {/* Background decorative element */}
      <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
      
      <div className="relative z-10 mx-auto max-w-6xl">
        <h2 className="text-center text-3xl font-semibold tracking-tight text-on-brand">{t("title")}</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {reasons.map(([title, body, Icon]) => (
            <div key={title} className="text-center">
              <Icon weight="duotone" className="mx-auto h-12 w-12 text-on-brand/90" />
              <h3 className="mt-4 text-lg font-semibold text-on-brand">{t(title)}</h3>
              <p className="mt-2 text-sm leading-6 text-on-brand/80">{t(body)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
