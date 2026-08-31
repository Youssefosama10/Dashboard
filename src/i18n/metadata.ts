import { getTranslations, setRequestLocale } from "next-intl/server";
import { resolveLocale } from "@/i18n/locale";

export async function generateNavMetadata(
  params: Promise<{ locale: string }>,
  navKey: string,
  description?: string,
) {
  const { locale: raw } = await params;
  const locale = resolveLocale(raw);
  const t = await getTranslations({ locale, namespace: "nav" });
  return {
    title: t(navKey as never),
    ...(description ? { description } : {}),
  };
}

export async function withLocale(params: Promise<{ locale: string }>) {
  const { locale: raw } = await params;
  const locale = resolveLocale(raw);
  setRequestLocale(locale);
  return locale;
}
