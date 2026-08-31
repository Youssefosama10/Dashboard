"use client";

import type { DateRangePreset } from "@/types";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useT } from "@/i18n/use-locale";

const presets: { value: DateRangePreset; labelKey: string }[] = [
  { value: "today", labelKey: "dates.today" },
  { value: "week", labelKey: "dates.week" },
  { value: "month", labelKey: "dates.month" },
  { value: "year", labelKey: "dates.year" },
];

interface DateRangeSelectorProps {
  value: DateRangePreset;
  onChange: (value: DateRangePreset) => void;
  className?: string;
}

export function DateRangeSelector({
  value,
  onChange,
  className,
}: DateRangeSelectorProps) {
  const t = useT();
  return (
    <div className={cn("flex flex-wrap gap-1 rounded-lg border bg-muted/50 p-1", className)}>
      {presets.map((preset) => (
        <Button
          key={preset.value}
          variant={value === preset.value ? "secondary" : "ghost"}
          size="sm"
          className="h-8 text-xs"
          onClick={() => onChange(preset.value)}
        >
          {t(preset.labelKey)}
        </Button>
      ))}
    </div>
  );
}
