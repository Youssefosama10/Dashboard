"use client";

import { useMemo } from "react";
import { products } from "@/data/mock/products";
import { getAnalyticsData } from "@/data/mock";
import { formatMonthLabel } from "@/lib/format";
import { useLocale, type Translate } from "@/i18n/use-locale";
import type { DateRangePreset } from "@/types";

export function lookup(t: Translate, key: string, fallback: string): string {
  if (!t.has(key)) return fallback;
  return t(key);
}

export function translateProductName(t: Translate, name: string): string {
  return lookup(t, `products.names.${name}`, name);
}

export function translateCategory(t: Translate, category: string): string {
  return lookup(t, `products.categories.${category}`, category);
}

export function translateProductDescription(
  t: Translate,
  name: string,
  fallback?: string,
): string {
  const localizedName = translateProductName(t, name);
  if (!t.has("products.descriptionTemplate")) {
    return fallback ?? `Premium ${name.toLowerCase()} designed for professionals and enthusiasts.`;
  }
  return t("products.descriptionTemplate", { name: localizedName });
}

export function translateCountry(t: Translate, country: string): string {
  return lookup(t, `countries.${country}`, country);
}

export function translateEventTitle(t: Translate, id: string, fallback: string): string {
  return lookup(t, `calendar.events.${id}`, fallback);
}

export function translateEventDescription(
  t: Translate,
  id: string,
  fallback: string,
): string {
  return lookup(t, `calendar.eventDescriptions.${id}`, fallback);
}

export function translateTaskTitle(t: Translate, id: string, fallback: string): string {
  return lookup(t, `kanban.tasks.${id}`, fallback);
}

export function translateTaskDescription(
  t: Translate,
  id: string,
  fallback: string,
): string {
  return lookup(t, `kanban.taskDescriptions.${id}`, fallback);
}

export function translateKanbanTag(t: Translate, tag: string): string {
  return lookup(t, `kanban.tags.${tag}`, tag);
}

const ACTIVITY_ACTION_KEYS: Record<string, string> = {
  "created order": "activity.createdOrder",
  "updated product": "activity.updatedProduct",
  "added customer": "activity.addedCustomer",
  "exported report": "activity.exportedReport",
  "shipped order": "activity.shippedOrder",
  "updated settings": "activity.updatedSettings",
};

export function translateActivityAction(t: Translate, action: string): string {
  const key = ACTIVITY_ACTION_KEYS[action];
  return key ? t(key) : action;
}

export function translateActivityTarget(t: Translate, target: string): string {
  const activityKey = `activity.targets.${target}`;
  if (t.has(activityKey)) return t(activityKey);
  return translateProductName(t, target);
}

/** Prefer canonical English when draft equals current translation or original. */
export function resolveCanonical(
  draft: string,
  original: string,
  translated: string,
): string {
  if (draft === translated || draft === original) return original;
  return draft;
}

export function useLocalizedAnalytics(preset: DateRangePreset) {
  const { locale, t } = useLocale();
  return useMemo(() => {
    const data = getAnalyticsData(preset);
    const localizeMonths = <T extends { name: string }>(rows: T[]) =>
      rows.map((row, i) => ({ ...row, name: formatMonthLabel(i, locale) }));
    return {
      revenue: localizeMonths(data.revenue),
      sales: localizeMonths(data.sales),
      orders: localizeMonths(data.orders),
      customers: localizeMonths(data.customers),
      traffic: data.traffic.map((row) => ({
        ...row,
        name: lookup(t, `traffic.${row.name}`, row.name),
      })),
      products: data.products.map((row, i) => {
        const originalName = products[i]?.name ?? row.name;
        return { ...row, name: translateProductName(t, originalName) };
      }),
    };
  }, [preset, locale, t]);
}
