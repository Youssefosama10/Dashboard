"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useT } from "@/i18n/use-locale";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useT();
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-4 text-center">
      <h1 className="text-4xl font-bold">{t("errors.title")}</h1>
      <p className="max-w-md text-muted-foreground">{t("errors.description")}</p>
      <Button onClick={reset}>{t("common.retry")}</Button>
    </div>
  );
}
