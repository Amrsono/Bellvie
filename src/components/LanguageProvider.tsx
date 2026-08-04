"use client";

import { useEffect } from "react";
import { useLanguageStore } from "@/store/useLanguageStore";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useLanguageStore((state) => state.lang);

  useEffect(() => {
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  }, [lang]);

  return <>{children}</>;
}
