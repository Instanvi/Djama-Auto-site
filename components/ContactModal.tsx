"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import type { Car } from "@/data/cars";
import Dialog from "./Dialog";

type ContactModalProps = {
  car: Car | null;
  open: boolean;
  onClose: () => void;
};

export default function ContactModal({ car, open, onClose }: ContactModalProps) {
  const t = useTranslations("Contact");
  const [sent, setSent] = useState(false);

  function close() {
    setSent(false);
    onClose();
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <Dialog
      open={open}
      onClose={close}
      closeLabel={t("close")}
      labelledBy="contact-title"
      panelClassName="max-w-md rounded-2xl bg-paper-raised p-6 shadow-xl"
    >
      {sent ? (
        <div>
          <h2 id="contact-title" className="text-2xl font-semibold tracking-tight text-ink">
            {t("successTitle")}
          </h2>
          <p className="mt-3 text-sm leading-6 text-muted">{t("successBody")}</p>
          <button
            type="button"
            onClick={close}
            className="mt-6 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-on-accent"
          >
            {t("close")}
          </button>
        </div>
      ) : (
        <>
          <h2 id="contact-title" className="text-2xl font-semibold tracking-tight text-ink">
            {car ? t("title") : t("generalTitle")}
          </h2>
          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <label className="block text-sm font-medium text-ink">
              {t("name")}
              <input
                required
                name="name"
                placeholder={t("namePlaceholder")}
                className="mt-1 w-full rounded-xl border border-line bg-paper px-3 py-2.5"
              />
            </label>
            <label className="block text-sm font-medium text-ink">
              {t("phone")}
              <input
                required
                name="phone"
                type="tel"
                placeholder={t("phonePlaceholder")}
                className="mt-1 w-full rounded-xl border border-line bg-paper px-3 py-2.5"
              />
            </label>
            <p className="text-sm text-muted">
              <span className="font-medium text-ink">{t("car")}: </span>
              {car ? `${car.year} ${car.make} ${car.model}` : t("general")}
            </p>
            <label className="block text-sm font-medium text-ink">
              {t("message")}
              <textarea
                name="message"
                rows={3}
                placeholder={t("messagePlaceholder")}
                className="mt-1 w-full rounded-xl border border-line bg-paper px-3 py-2.5"
              />
            </label>
            <button
              type="submit"
              className="w-full rounded-full bg-accent px-4 py-3 text-sm font-semibold text-on-accent hover:bg-accent-strong"
            >
              {t("submit")}
            </button>
          </form>
        </>
      )}
    </Dialog>
  );
}
