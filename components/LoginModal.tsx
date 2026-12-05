"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import Dialog from "./Dialog";
import { useSession } from "@/lib/session";

export default function LoginModal() {
  const t = useTranslations("Login");
  const { loginOpen, closeLogin, login } = useSession();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    login(email, password);
    setPassword("");
  }

  return (
    <Dialog
      open={loginOpen}
      onClose={closeLogin}
      closeLabel={t("close")}
      labelledBy="login-title"
      panelClassName="max-w-md rounded-2xl bg-paper-raised p-6 shadow-xl"
    >
      <h2 id="login-title" className="text-2xl font-semibold tracking-tight text-ink">
        {t("title")}
      </h2>
      <p className="mt-2 text-sm leading-6 text-muted">{t("hint")}</p>
      <form onSubmit={onSubmit} className="mt-6 space-y-4">
        <label className="block text-sm font-medium text-ink">
          {t("email")}
          <input
            required
            type="email"
            autoComplete="username"
            value={email}
            placeholder={t("emailPlaceholder")}
            onChange={(event) => setEmail(event.target.value)}
            className="mt-1 w-full rounded-xl border border-line bg-paper px-3 py-2.5 text-ink"
          />
        </label>
        <label className="block text-sm font-medium text-ink">
          {t("password")}
          <input
            required
            type="password"
            autoComplete="current-password"
            value={password}
            placeholder={t("passwordPlaceholder")}
            onChange={(event) => setPassword(event.target.value)}
            className="mt-1 w-full rounded-xl border border-line bg-paper px-3 py-2.5 text-ink"
          />
        </label>
        <button
          type="submit"
          className="w-full rounded-full bg-accent px-4 py-3 text-sm font-semibold text-on-accent hover:bg-accent-strong"
        >
          {t("submit")}
        </button>
      </form>
    </Dialog>
  );
}
