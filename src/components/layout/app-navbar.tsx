"use client";

import { useEffect, useState } from "react";
import { useRouter } from "@/i18n/navigation";
import { useTheme } from "next-themes";
import {
  Bell,
  Check,
  LogOut,
  Menu,
  MessageSquare,
  Monitor,
  Moon,
  Search,
  Settings,
  Sun,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { UserAvatar } from "@/components/common/user-avatar";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { useSidebar } from "@/hooks/use-sidebar";
import { useNotifications } from "@/providers/notifications-provider";
import { GlobalSearch } from "@/components/layout/global-search";
import { currentUser } from "@/config/navigation";
import { messages } from "@/data/mock";
import { formatRelativeTime } from "@/lib/format";
import { toast } from "@/lib/toast";
import { useLocale } from "@/i18n/use-locale";

export function AppNavbar() {
  const { setMobileOpen } = useSidebar();
  const { theme, setTheme } = useTheme();
  const { notifications, unreadCount, markAsRead, markAllAsRead } =
    useNotifications();
  const router = useRouter();
  const [searchOpen, setSearchOpen] = useState(false);
  const { locale, t } = useLocale();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 flex h-14 items-center gap-4 border-b bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/60 lg:px-6">
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setMobileOpen(true)}
          aria-label={t("common.openMenu")}
        >
          <Menu className="size-5" />
        </Button>

        <Button
          variant="outline"
          className="hidden h-9 w-64 justify-start text-muted-foreground sm:flex"
          onClick={() => setSearchOpen(true)}
        >
          <Search className="me-2 size-4" />
          {t("navbar.search")}
          <kbd className="pointer-events-none ms-auto hidden h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium sm:flex">
            <span className="text-xs">⌘</span>K
          </kbd>
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className="sm:hidden"
          onClick={() => setSearchOpen(true)}
          aria-label={t("navbar.searchAria")}
        >
          <Search className="size-5" />
        </Button>

        <div className="ms-auto flex items-center gap-1">
          <Popover>
            <PopoverTrigger
              className="relative inline-flex size-9 items-center justify-center rounded-lg hover:bg-muted"
              aria-label={t("navbar.notifications")}
            >
              <Bell className="size-5" />
              {unreadCount > 0 && (
                <Badge className="absolute -end-0.5 -top-0.5 size-5 justify-center p-0 text-[10px]">
                  {unreadCount}
                </Badge>
              )}
            </PopoverTrigger>
            <PopoverContent align="end" className="w-80 p-0">
              <div className="flex items-center justify-between border-b p-4">
                <h4 className="font-semibold">{t("navbar.notifications")}</h4>
                {unreadCount > 0 && (
                  <Button variant="ghost" size="sm" onClick={markAllAsRead}>
                    {t("navbar.markAllRead")}
                  </Button>
                )}
              </div>
              <ScrollArea className="h-[300px]">
                {notifications.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    className="flex w-full gap-3 border-b p-4 text-start hover:bg-muted/50"
                    onClick={() => markAsRead(n.id)}
                  >
                    <div className="flex-1 space-y-1">
                      <p className={n.read ? "text-sm" : "text-sm font-medium"}>
                        {t(`notifications.${n.id}Title`)}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {t(`notifications.${n.id}Message`)}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {formatRelativeTime(n.timestamp, locale)}
                      </p>
                    </div>
                    {!n.read && (
                      <span className="mt-1 size-2 shrink-0 rounded-full bg-primary" />
                    )}
                  </button>
                ))}
              </ScrollArea>
            </PopoverContent>
          </Popover>

          <DropdownMenu>
            <DropdownMenuTrigger
              className="inline-flex size-9 items-center justify-center rounded-lg hover:bg-muted"
              aria-label={t("navbar.messages")}
            >
              <MessageSquare className="size-5" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-72">
              <DropdownMenuLabel>{t("navbar.messages")}</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {messages.map((m) => (
                <DropdownMenuItem key={m.id} className="flex flex-col items-start gap-1 p-3">
                  <div className="flex w-full items-center justify-between">
                    <span className="font-medium">{m.sender}</span>
                    {m.unread && <span className="size-2 rounded-full bg-primary" />}
                  </div>
                  <span className="text-xs text-muted-foreground">{t(`messages.${m.id}`)}</span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <LanguageSwitcher />

          <DropdownMenu>
            <DropdownMenuTrigger
              className="inline-flex size-9 items-center justify-center rounded-lg hover:bg-muted"
              aria-label={t("navbar.theme")}
            >
              <Sun className="size-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute size-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setTheme("light")}>
                <Sun className="me-2 size-4" />
                {t("navbar.light")}
                {theme === "light" && <Check className="ms-auto size-4" />}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTheme("dark")}>
                <Moon className="me-2 size-4" />
                {t("navbar.dark")}
                {theme === "dark" && <Check className="ms-auto size-4" />}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTheme("system")}>
                <Monitor className="me-2 size-4" />
                {t("navbar.system")}
                {theme === "system" && <Check className="ms-auto size-4" />}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger className="ms-1 rounded-full" aria-label={t("navbar.userMenu")}>
              <UserAvatar name={currentUser.name} className="size-8" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>
                <div className="flex flex-col">
                  <span>{currentUser.name}</span>
                  <span className="text-xs font-normal text-muted-foreground">
                    {currentUser.email}
                  </span>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => router.push("/dashboard/profile")}>
                <User className="me-2 size-4" />
                {t("nav.profile")}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => router.push("/dashboard/settings")}>
                <Settings className="me-2 size-4" />
                {t("nav.settings")}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => toast.info(t("common.loggedOut"))}>
                <LogOut className="me-2 size-4" />
                {t("common.logout")}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>
      <GlobalSearch open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  );
}
