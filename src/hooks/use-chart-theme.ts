"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

export function useChartTheme() {
  const { resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const isDark = mounted && resolvedTheme === "dark";

  return {
    mounted,
    isDark,
    grid: isDark ? "oklch(1 0 0 / 8%)" : "oklch(0.922 0 0)",
    axis: isDark ? "oklch(0.708 0 0)" : "oklch(0.556 0 0)",
    tooltip: {
      background: isDark ? "oklch(0.205 0 0)" : "oklch(1 0 0)",
      border: isDark ? "oklch(1 0 0 / 10%)" : "oklch(0.922 0 0)",
      text: isDark ? "oklch(0.985 0 0)" : "oklch(0.145 0 0)",
    },
    colors: [
      "oklch(0.65 0.2 250)",
      "oklch(0.7 0.15 160)",
      "oklch(0.75 0.18 80)",
      "oklch(0.6 0.2 30)",
      "oklch(0.55 0.15 300)",
    ],
  };
}
