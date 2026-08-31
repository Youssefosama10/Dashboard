"use client";

import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useT } from "@/i18n/use-locale";

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  const t = useT();
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <AlertCircle className="size-12 text-destructive" />
      <h3 className="mt-4 text-lg font-medium">{t("errors.title")}</h3>
      <p className="mt-1 max-w-sm text-sm text-muted-foreground">
        {message ?? t("errors.generic")}
      </p>
      {onRetry && (
        <Button variant="outline" className="mt-4" onClick={onRetry}>
          {t("common.retry")}
        </Button>
      )}
    </div>
  );
}
