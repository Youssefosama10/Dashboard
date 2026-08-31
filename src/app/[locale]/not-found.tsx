"use client";

import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { useT } from "@/i18n/use-locale";

export default function NotFound() {
  const t = useT();
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-4 text-center">
      <h1 className="text-6xl font-bold">404</h1>
      <h2 className="text-xl font-semibold">{t("errors.notFound")}</h2>
      <p className="max-w-md text-muted-foreground">{t("errors.notFoundDesc")}</p>
      <Button nativeButton={false} render={<Link href="/dashboard" />}>
        {t("errors.backHome")}
      </Button>
    </div>
  );
}
