"use client";

import { NextIntlClientProvider } from "next-intl";
import type { ReactNode } from "react";
import { getIntlMessageFallback, onIntlError } from "@/i18n/intl-error";
import type { Locale } from "@/i18n/types";

export function IntlProvider({
  locale,
  messages,
  children,
}: {
  locale: Locale;
  messages: Record<string, unknown>;
  children: ReactNode;
}) {
  return (
    <NextIntlClientProvider
      locale={locale}
      messages={messages}
      onError={onIntlError}
      getMessageFallback={getIntlMessageFallback}
    >
      {children}
    </NextIntlClientProvider>
  );
}
