"use client";

import { Link, usePathname } from "@/i18n/navigation";
import { ChevronLeft, LogOut, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { UserAvatar } from "@/components/common/user-avatar";
import { useSidebar } from "@/hooks/use-sidebar";
import { useReducedMotion } from "@/hooks/use-media-query";
import {
  mainNavGroups,
  footerNavItems,
  currentUser,
} from "@/config/navigation";
import { toast } from "@/lib/toast";
import { useLocale } from "@/i18n/use-locale";

function NavLink({
  href,
  title,
  icon: Icon,
  collapsed,
  dir,
}: {
  href: string;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  collapsed: boolean;
  dir: "ltr" | "rtl";
}) {
  const pathname = usePathname();
  const isActive =
    href === "/dashboard"
      ? pathname === "/dashboard"
      : pathname.startsWith(href);

  const link = (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "group relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
        isActive
          ? "bg-sidebar-accent text-sidebar-accent-foreground"
          : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground",
        collapsed && "justify-center px-2",
      )}
    >
      {isActive && (
        <span className="absolute start-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-full bg-sidebar-primary" />
      )}
      <Icon className="size-4 shrink-0" />
      {!collapsed && <span>{title}</span>}
    </Link>
  );

  if (collapsed) {
    return (
      <Tooltip>
        <TooltipTrigger className="block w-full">{link}</TooltipTrigger>
        <TooltipContent side={dir === "rtl" ? "left" : "right"}>{title}</TooltipContent>
      </Tooltip>
    );
  }

  return link;
}

export function AppSidebar() {
  const { collapsed, toggleCollapsed } = useSidebar();
  const reducedMotion = useReducedMotion();
  const { t, dir } = useLocale();

  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 64 : 256 }}
      transition={reducedMotion ? { duration: 0 } : { duration: 0.2, ease: "easeInOut" }}
      className="hidden h-full shrink-0 flex-col border-e border-sidebar-border bg-sidebar md:flex"
    >
      <div className="flex h-14 items-center justify-between border-b border-sidebar-border px-4">
        {!collapsed && (
          <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
            <Sparkles className="size-5" />
            <span>{t("nav.dashboard")}</span>
          </Link>
        )}
        <Button
          variant="ghost"
          size="icon"
          className={cn("size-8", collapsed && "mx-auto")}
          onClick={toggleCollapsed}
          aria-label={collapsed ? t("common.expandSidebar") : t("common.collapseSidebar")}
        >
          <ChevronLeft
            className={cn(
              "size-4 transition-transform rtl:rotate-180",
              collapsed && "rotate-180 rtl:rotate-0",
            )}
          />
        </Button>
      </div>

      <nav className="flex-1 space-y-4 overflow-y-auto p-3" aria-label={t("nav.mainNav")}>
        {mainNavGroups.map((group, gi) => (
          <div key={gi} className="space-y-1">
            {group.labelKey && !collapsed && (
              <p className="px-3 pb-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {t(group.labelKey)}
              </p>
            )}
            {group.items.map((item) => (
              <NavLink
                key={item.href}
                href={item.href}
                title={t(item.titleKey)}
                icon={item.icon}
                collapsed={collapsed}
                dir={dir}
              />
            ))}
          </div>
        ))}
      </nav>

      <div className="border-t border-sidebar-border p-3 space-y-1">
        {footerNavItems.map((item) => (
          <NavLink
            key={item.href}
            href={item.href}
            title={t(item.titleKey)}
            icon={item.icon}
            collapsed={collapsed}
            dir={dir}
          />
        ))}
        <div
          className={cn(
            "mt-2 flex items-center gap-3 rounded-lg p-2",
            collapsed && "justify-center",
          )}
        >
          <UserAvatar name={currentUser.name} />
          {!collapsed && (
            <div className="flex-1 truncate">
              <p className="text-sm font-medium">{currentUser.name}</p>
              <p className="truncate text-xs text-muted-foreground">
                {currentUser.email}
              </p>
            </div>
          )}
        </div>
        <Button
          variant="ghost"
          size="sm"
          className={cn("w-full justify-start gap-2", collapsed && "justify-center px-2")}
          onClick={() => toast.info(t("common.loggedOut"))}
        >
          <LogOut className="size-4" />
          {!collapsed && t("common.logout")}
        </Button>
      </div>
    </motion.aside>
  );
}
