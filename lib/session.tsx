"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useRouter, usePathname } from "next/navigation";

const STORAGE_KEY = "djama_session";

type User = { 
  email: string;
  name: string;
  role: 'admin' | 'user';
};

type SessionValue = {
  user: User | null;
  ready: boolean;
  logout: () => void;
};

const SessionContext = createContext<SessionValue | null>(null);

function nameFromEmail(email: string): string {
  const local = email.split("@")[0] ?? email;
  const words = local.replace(/[._-]+/g, " ").trim();
  if (!words) return email;
  return words.replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function loadSession(): User | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    
    const session = JSON.parse(raw);
    
    // Check if session has expired
    if (session.expiresAt && Date.now() > session.expiresAt) {
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }
    
    // Session is valid
    return {
      email: session.email,
      name: nameFromEmail(session.email),
      role: session.role || 'user'
    };
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    return null;
  }
}

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  // Load session on mount and whenever pathname changes (navigation)
  useEffect(() => {
    const session = loadSession();
    setUser(session);
    setReady(true);
  }, [pathname]);

  // Also listen for storage events (for cross-tab synchronization)
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        const session = loadSession();
        setUser(session);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const value = useMemo<SessionValue>(
    () => ({
      user,
      ready,
      logout: () => {
        localStorage.removeItem(STORAGE_KEY);
        setUser(null);
        router.push('/');
      },
    }),
    [user, ready, router],
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession(): SessionValue {
  const value = useContext(SessionContext);
  if (!value) throw new Error("useSession must be used inside SessionProvider");
  return value;
}
