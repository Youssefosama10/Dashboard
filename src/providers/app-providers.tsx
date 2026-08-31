"use client";

import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/providers/theme-provider";
import { useLocale } from "@/i18n/use-locale";
import { Toaster } from "@/components/ui/sonner";
import { NotificationsProvider } from "@/providers/notifications-provider";

function ThemedToaster() {
  const { dir } = useLocale();
  return (
    <Toaster
      richColors
      closeButton
      position={dir === "rtl" ? "top-left" : "top-right"}
    />
  );
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <NotificationsProvider>
        <TooltipProvider delay={0}>
          {children}
          <ThemedToaster />
        </TooltipProvider>
      </NotificationsProvider>
    </ThemeProvider>
  );
}
