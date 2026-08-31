"use client";

import { Link, usePathname } from "@/i18n/navigation";
import { LogOut, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { UserAvatar } from "@/components/common/user-avatar";
import { useSidebar } from "@/hooks/use-sidebar";
import {
  mainNavGroups,
  footerNavItems,
  currentUser,
} from "@/config/navigation";
import { toast } from "@/lib/toast";
import { useLocale } from "@/i18n/use-locale";

export function MobileSidebar() {
  const { mobileOpen, setMobileOpen } = useSidebar();
  const pathname = usePathname();
  const { dir, t } = useLocale();

  return (
    <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
      <SheetContent side={dir === "rtl" ? "right" : "left"} className="w-72 p-0">
        <SheetHeader className="border-b p-4">
          <SheetTitle className="flex items-center gap-2">
            <Sparkles className="size-5" />
            {t("nav.dashboard")}
          </SheetTitle>
        </SheetHeader>
        <nav className="flex-1 space-y-4 overflow-y-auto p-3" aria-label={t("nav.mobileNav")}>
          {mainNavGroups.map((group, gi) => (
            <div key={gi} className="space-y-1">
              {group.labelKey && (
                <p className="px-3 pb-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  {t(group.labelKey)}
                </p>
              )}
              {group.items.map((item) => {
                const isActive =
                  item.href === "/dashboard"
                    ? pathname === "/dashboard"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-accent text-accent-foreground"
                        : "text-muted-foreground hover:bg-accent/50 hover:text-accent-foreground",
                    )}
                  >
                    <item.icon className="size-4" />
                    {t(item.titleKey)}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>
        <div className="border-t p-3 space-y-1">
          {footerNavItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent/50"
            >
              <item.icon className="size-4" />
              {t(item.titleKey)}
            </Link>
          ))}
          <div className="flex items-center gap-3 p-2">
            <UserAvatar name={currentUser.name} />
            <div className="flex-1 truncate">
              <p className="text-sm font-medium">{currentUser.name}</p>
              <p className="truncate text-xs text-muted-foreground">
                {currentUser.email}
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-start gap-2"
            onClick={() => toast.info(t("common.loggedOut"))}
          >
            <LogOut className="size-4" />
            {t("common.logout")}
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
