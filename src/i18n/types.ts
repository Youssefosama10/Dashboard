export type Locale = "en" | "ar";
export type Dir = "ltr" | "rtl";

export function localeToIntl(locale: Locale): string {
  return locale === "ar" ? "ar-SA" : "en-US";
}

export function localeToDir(locale: Locale): Dir {
  return locale === "ar" ? "rtl" : "ltr";
}
