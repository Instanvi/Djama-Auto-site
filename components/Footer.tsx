import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { rates } from "@/data/rates";

export default async function Footer() {
  const t = await getTranslations("Footer");
  const year = Number(rates.asOf.slice(0, 4));

  return (
    <footer className="mt-auto border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-4">
        <div>
          <Image
            src="/brand/djama-auto-emblem.png"
            alt="Djama Auto"
            width={1053}
            height={672}
            className="h-16 w-auto"
          />
          <p className="mt-4 text-sm leading-6 text-muted">{t("blurb")}</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-brand">{t("doualaLabel")}</p>
          <p className="mt-2 text-sm leading-6 text-ink">{t("douala")}</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-brand">{t("yaoundeLabel")}</p>
          <p className="mt-2 text-sm leading-6 text-ink">{t("yaounde")}</p>
        </div>
        <div className="space-y-2 text-sm">
          <p>
            <span className="text-muted">{t("phoneLabel")}</span>
            <br />
            <a className="text-ink" href={`tel:${t("phone").replace(/\s/g, "")}`}>
              {t("phone")}
            </a>
          </p>
          <p>
            <span className="text-muted">{t("emailLabel")}</span>
            <br />
            <a className="text-ink" href={`mailto:${t("email")}`}>
              {t("email")}
            </a>
          </p>
          <a className="inline-block text-brand" href="https://djamaairlogistics.com/" target="_blank" rel="noreferrer">
            {t("logistics")}
          </a>
        </div>
      </div>
      <p className="border-t border-line px-4 py-4 text-center text-xs text-muted">{t("rights", { year })}</p>
    </footer>
  );
}
