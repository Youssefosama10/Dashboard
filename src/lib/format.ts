import en from "../../messages/en.json";
import ar from "../../messages/ar.json";
import type { Locale } from "@/i18n/types";
import { localeToIntl } from "@/i18n/types";

const catalogs = { en, ar } as const;

function tCatalog(
  locale: Locale,
  key: string,
  vars?: Record<string, string | number>,
): string {
  const parts = key.split(".");
  let current: unknown = catalogs[locale];
  for (const part of parts) {
    if (current && typeof current === "object" && part in current) {
      current = (current as Record<string, unknown>)[part];
    } else {
      return key;
    }
  }
  if (typeof current !== "string") return key;
  if (!vars) return current;
  return current.replace(/\{(\w+)\}/g, (_, name: string) =>
    String(vars[name] ?? `{${name}}`),
  );
}

export function formatCurrency(amount: number, locale: Locale = "en"): string {
  return new Intl.NumberFormat(localeToIntl(locale), {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatNumber(num: number, locale: Locale = "en"): string {
  return new Intl.NumberFormat(localeToIntl(locale)).format(num);
}

export function formatPercent(value: number, locale: Locale = "en"): string {
  const sign = value >= 0 ? "+" : "";
  const formatted = new Intl.NumberFormat(localeToIntl(locale), {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(Math.abs(value));
  return `${sign}${formatted}%`;
}

export function formatDate(date: string | Date, locale: Locale = "en"): string {
  return new Intl.DateTimeFormat(localeToIntl(locale), {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date));
}

export function formatDateTime(date: string | Date, locale: Locale = "en"): string {
  return new Intl.DateTimeFormat(localeToIntl(locale), {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(date));
}

export function formatRelativeTime(date: string, locale: Locale = "en"): string {
  const now = new Date();
  const then = new Date(date);
  const diffMs = now.getTime() - then.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return tCatalog(locale, "common.justNow");
  if (diffMins < 60) return tCatalog(locale, "common.minutesAgo", { n: diffMins });
  if (diffHours < 24) return tCatalog(locale, "common.hoursAgo", { n: diffHours });
  if (diffDays < 7) return tCatalog(locale, "common.daysAgo", { n: diffDays });
  return formatDate(date, locale);
}

export function formatMonthLabel(index: number, locale: Locale = "en"): string {
  return new Intl.DateTimeFormat(localeToIntl(locale), { month: "short" }).format(
    new Date(2025, index, 1),
  );
}

export function exportToCsv<T extends object>(
  data: T[],
  filename: string,
  columns: { key: keyof T; label: string }[],
) {
  const header = columns.map((c) => c.label).join(",");
  const rows = data.map((row) =>
    columns
      .map((c) => {
        const val = row[c.key];
        const str = String(val ?? "");
        return str.includes(",") ? `"${str}"` : str;
      })
      .join(","),
  );
  const csv = [header, ...rows].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${filename}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}
