"use client";

import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";
import { TrendingDown, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatNumber, formatPercent } from "@/lib/format";
import { useLocale } from "@/i18n/use-locale";

interface StatCardProps {
  title: string;
  value: string | number;
  change: number;
  icon: LucideIcon;
  comparison?: string;
  className?: string;
}

export function StatCard({
  title,
  value,
  change,
  icon: Icon,
  comparison,
  className,
}: StatCardProps) {
  const { locale, t } = useLocale();
  const isPositive = change >= 0;

  return (
    <Card className={cn("transition-shadow hover:shadow-md", className)}>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <div className="rounded-lg bg-muted p-2">
          <Icon className="size-4 text-muted-foreground" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold tracking-tight">
          {typeof value === "number" ? formatNumber(value, locale) : value}
        </div>
        <div className="mt-1 flex items-center gap-1 text-xs">
          {isPositive ? (
            <TrendingUp className="size-3 text-emerald-500" />
          ) : (
            <TrendingDown className="size-3 text-red-500" />
          )}
          <span className={isPositive ? "text-emerald-500" : "text-red-500"}>
            {formatPercent(change, locale)}
          </span>
          <span className="text-muted-foreground">
            {comparison ?? t("common.vsLastPeriod")}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
