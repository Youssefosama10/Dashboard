import type { IntlError } from "next-intl";

export function onIntlError(error: IntlError) {
  if (error.code === "MISSING_MESSAGE") return;
  console.error(error);
}

export function getIntlMessageFallback({
  namespace,
  key,
}: {
  namespace?: string;
  key: string;
}) {
  return [namespace, key].filter(Boolean).join(".");
}
