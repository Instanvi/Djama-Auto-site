"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "djama-auto-session";

type User = { name: string; email: string };

type SessionValue = {
  user: User | null;
  ready: boolean;
  loginOpen: boolean;
  openLogin: () => void;
  closeLogin: () => void;
  login: (email: string, password: string) => void;
  logout: () => void;
};

const SessionContext = createContext<SessionValue | null>(null);

function nameFromEmail(email: string): string {
  const local = email.split("@")[0] ?? email;
  const words = local.replace(/[._-]+/g, " ").trim();
  if (!words) return email;
  return words.replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setUser(JSON.parse(raw) as User);
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
    setReady(true);
  }, []);

  const value = useMemo<SessionValue>(
    () => ({
      user,
      ready,
      loginOpen,
      openLogin: () => setLoginOpen(true),
      closeLogin: () => setLoginOpen(false),
      login: (email: string, password: string) => {
        const trimmed = email.trim();
        if (!trimmed || !password) return;
        const next = { email: trimmed, name: nameFromEmail(trimmed) };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        setUser(next);
        setLoginOpen(false);
      },
      logout: () => {
        localStorage.removeItem(STORAGE_KEY);
        setUser(null);
      },
    }),
    [user, ready, loginOpen],
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession(): SessionValue {
  const value = useContext(SessionContext);
  if (!value) throw new Error("useSession must be used inside SessionProvider");
  return value;
}
