"use client";

import { Suspense, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useSession } from "@/lib/session";
import LocaleSwitch from "./LocaleSwitch";

const links = [
  { href: "/#inventory", key: "inventory" },
  { href: "/#how", key: "how" },
  { href: "/#contact", key: "contact" },
] as const;

export default function Header() {
  const t = useTranslations("Header");
  const { user, ready, openLogin, logout } = useSession();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-0">
          <Image
            src="/brand/djama-auto-emblem.png"
            alt="Djama Auto"
            width={1053}
            height={672}
            priority
            className="h-11 w-auto"
          />
          <span className="text-2xl font-bold tracking-tight text-ink">
            jama <span className="text-accent">Auto</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <Link key={link.key} href={link.href} className="text-sm text-muted hover:text-ink">
              {t(link.key)}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Suspense fallback={null}>
            <LocaleSwitch />
          </Suspense>
          {ready && user ? (
            <>
              <span className="text-sm text-ink">{t("greeting", { name: user.name })}</span>
              <button type="button" onClick={logout} className="text-sm font-medium text-brand">
                {t("logout")}
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={openLogin}
              className="rounded-full border border-ink px-4 py-2 text-sm font-medium text-ink"
            >
              {t("login")}
            </button>
          )}
        </div>

        <button
          type="button"
          className="md:hidden text-sm font-medium text-ink"
          aria-expanded={open}
          aria-label={open ? t("closeMenu") : t("openMenu")}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? t("closeMenu") : t("openMenu")}
        </button>
      </div>

      {open && (
        <div className="border-t border-line px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {links.map((link) => (
              <Link key={link.key} href={link.href} onClick={() => setOpen(false)} className="text-base text-ink">
                {t(link.key)}
              </Link>
            ))}
            <Suspense fallback={null}>
              <LocaleSwitch />
            </Suspense>
            {ready && user ? (
              <button type="button" onClick={logout} className="text-left text-base font-medium text-brand">
                {t("logout")}
              </button>
            ) : (
              <button type="button" onClick={openLogin} className="text-left text-base font-medium text-ink">
                {t("login")}
              </button>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
