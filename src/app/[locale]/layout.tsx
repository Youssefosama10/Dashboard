import type { ReactNode } from "react";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { Cairo, Geist, Geist_Mono } from "next/font/google";
import { AppProviders } from "@/providers/app-providers";
import { IntlProvider } from "@/providers/intl-provider";
import { routing } from "@/i18n/routing";
import { localeToDir } from "@/i18n/types";
import { resolveLocale } from "@/i18n/locale";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cairo = Cairo({
  variable: "--font-arabic",
  subsets: ["arabic", "latin"],
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = resolveLocale(raw);
  const tNav = await getTranslations({ locale, namespace: "nav" });
  const tMeta = await getTranslations({ locale, namespace: "meta" });
  return {
    title: {
      default: tNav("dashboard"),
      template: `%s | ${tNav("dashboard")}`,
    },
    description: tMeta("description"),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = resolveLocale(raw);

  setRequestLocale(locale);
  const messages = await getMessages();
  const dir = localeToDir(locale);

  return (
    <html
      lang={locale}
      dir={dir}
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${cairo.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <IntlProvider locale={locale} messages={messages}>
          <AppProviders>{children}</AppProviders>
        </IntlProvider>
      </body>
    </html>
  );
}
