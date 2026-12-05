"use client";

import { useSearchParams } from "next/navigation";
import { useRouter, usePathname } from "@/i18n/navigation";

export function useFleetFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const make = searchParams.get("make") ?? "";
  const model = searchParams.get("model") ?? "";
  const q = searchParams.get("q") ?? "";

  function setFilters(next: { make?: string; model?: string; q?: string }) {
    const params = new URLSearchParams(searchParams.toString());
    for (const key of ["make", "model", "q"] as const) {
      if (!(key in next)) continue;
      const value = next[key]?.trim() ?? "";
      if (value) params.set(key, value);
      else params.delete(key);
    }
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  return { make, model, q, setFilters };
}
