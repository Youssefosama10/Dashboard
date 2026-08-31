"use client";

import { useLocale } from "@/i18n/use-locale";

export function AppFooter() {
  const { t } = useLocale();
  return (
    <footer className="border-t px-4 py-4 lg:px-6">
      <div className="flex flex-col items-center justify-between gap-2 text-sm text-muted-foreground sm:flex-row">
        <p>
          &copy; {new Date().getFullYear()} {t("footer.rights")}
        </p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-foreground transition-colors">
            {t("footer.privacy")}
          </a>
          <a href="#" className="hover:text-foreground transition-colors">
            {t("footer.terms")}
          </a>
          <a href="#" className="hover:text-foreground transition-colors">
            {t("footer.support")}
          </a>
        </div>
      </div>
    </footer>
  );
}
