"use client";

import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { useT } from "@/i18n/use-locale";

const statusStyles: Record<string, string> = {
  active: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  inactive: "bg-zinc-500/10 text-zinc-600 dark:text-zinc-400",
  pending: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  blocked: "bg-red-500/10 text-red-600 dark:text-red-400",
  draft: "bg-zinc-500/10 text-zinc-600 dark:text-zinc-400",
  archived: "bg-zinc-500/10 text-zinc-500 dark:text-zinc-500",
  processing: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  shipped: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
  completed: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  cancelled: "bg-red-500/10 text-red-600 dark:text-red-400",
};

interface StatusBadgeProps {
  status: string;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const t = useT();
  const label = t(`status.${status}`);
  return (
    <Badge
      variant="secondary"
      className={cn("font-medium", statusStyles[status] ?? "", className)}
    >
      {label === `status.${status}` ? status.replace(/_/g, " ") : label}
    </Badge>
  );
}
