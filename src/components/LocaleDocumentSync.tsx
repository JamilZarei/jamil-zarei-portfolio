"use client";

import { useEffect } from "react";
import type { Locale } from "@/lib/locale";

export function LocaleDocumentSync({
  locale,
  dir,
}: {
  locale: Locale;
  dir: "ltr" | "rtl";
}) {
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
  }, [locale, dir]);

  return null;
}
