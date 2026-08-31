"use client";

import { useLocale as useNextIntlLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { localeToDir, type Dir, type Locale } from "@/i18n/types";

export type Translate = ((
  key: string,
  vars?: Record<string, string | number>,
) => string) & { has: (key: string) => boolean };

export function useLocale() {
  const locale = useNextIntlLocale() as Locale;
  const dir: Dir = localeToDir(locale);
  const router = useRouter();
  const pathname = usePathname();
  const translations = useTranslations();

  const t: Translate = Object.assign(
    (key: string, vars?: Record<string, string | number>) => {
      // next-intl accepts nested keys; cast for dynamic catalog keys
      return translations(key as never, vars as never);
    },
    { has: (key: string) => translations.has(key as never) },
  );

  const setLocale = (next: Locale) => {
    router.replace(pathname, { locale: next });
  };

  return { locale, dir, setLocale, t };
}

export function useT() {
  return useLocale().t;
}
