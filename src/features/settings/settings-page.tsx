"use client";

import { useState } from "react";
import { useTheme } from "next-themes";
import { Monitor, Moon, Sun, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/common/page-header";
import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { toast } from "@/lib/toast";
import { useLocale } from "@/i18n/use-locale";
import type { Locale } from "@/i18n/types";

interface NotificationSettings {
  email: boolean;
  orders: boolean;
  system: boolean;
  marketing: boolean;
}

const defaultNotifications: NotificationSettings = {
  email: true,
  orders: true,
  system: true,
  marketing: false,
};

function getInitialNotifications(): NotificationSettings {
  if (typeof window === "undefined") return defaultNotifications;
  const stored = localStorage.getItem("notification-settings");
  if (stored) {
    try {
      return JSON.parse(stored) as NotificationSettings;
    } catch {
      return defaultNotifications;
    }
  }
  return defaultNotifications;
}

export function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const { locale, setLocale, t } = useLocale();
  const [notifications, setNotifications] = useState<NotificationSettings>(getInitialNotifications);
  const [twoFactor, setTwoFactor] = useState(false);
  const [deleteAccount, setDeleteAccount] = useState(false);
  const [loading, setLoading] = useState(false);

  const saveNotifications = (updated: NotificationSettings) => {
    setNotifications(updated);
    localStorage.setItem("notification-settings", JSON.stringify(updated));
    toast.success(t("settings.notifSaved"));
  };

  const handleSave = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    setLoading(false);
    toast.success(t("settings.saved"));
  };

  return (
    <div className="space-y-6">
      <PageHeader title={t("settings.title")} description={t("settings.description")} />

      <Tabs defaultValue="appearance">
        <TabsList className="flex-wrap h-auto">
          <TabsTrigger value="appearance">{t("settings.appearance")}</TabsTrigger>
          <TabsTrigger value="notifications">{t("settings.notifications")}</TabsTrigger>
          <TabsTrigger value="security">{t("settings.security")}</TabsTrigger>
          <TabsTrigger value="language">{t("settings.language")}</TabsTrigger>
          <TabsTrigger value="privacy">{t("settings.privacy")}</TabsTrigger>
          <TabsTrigger value="account">{t("settings.account")}</TabsTrigger>
        </TabsList>

        <TabsContent value="appearance" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>{t("settings.appearance")}</CardTitle>
              <CardDescription>{t("settings.appearanceDesc")}</CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup value={theme} onValueChange={setTheme} className="space-y-3">
                {[
                  { value: "light", label: t("settings.light"), icon: Sun },
                  { value: "dark", label: t("settings.dark"), icon: Moon },
                  { value: "system", label: t("settings.system"), icon: Monitor },
                ].map(({ value, label, icon: Icon }) => (
                  <div key={value} className="flex items-center gap-3 rounded-lg border p-3">
                    <RadioGroupItem value={value} id={value} />
                    <Icon className="size-4 text-muted-foreground" />
                    <Label htmlFor={value} className="flex-1 cursor-pointer">{label}</Label>
                  </div>
                ))}
              </RadioGroup>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>{t("settings.notifications")}</CardTitle>
              <CardDescription>{t("settings.notificationsDesc")}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {([
                { key: "email" as const, label: t("settings.emailNotif"), desc: t("settings.emailNotifDesc") },
                { key: "orders" as const, label: t("settings.orderNotif"), desc: t("settings.orderNotifDesc") },
                { key: "system" as const, label: t("settings.systemNotif"), desc: t("settings.systemNotifDesc") },
                { key: "marketing" as const, label: t("settings.marketingNotif"), desc: t("settings.marketingNotifDesc") },
              ]).map(({ key, label, desc }) => (
                <div key={key} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">{label}</p>
                    <p className="text-xs text-muted-foreground">{desc}</p>
                  </div>
                  <Switch checked={notifications[key]} onCheckedChange={(v) => saveNotifications({ ...notifications, [key]: v })} />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="mt-4">
          <Card>
            <CardHeader><CardTitle>{t("settings.security")}</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">{t("settings.twoFactor")}</p>
                  <p className="text-xs text-muted-foreground">{t("settings.twoFactorDesc")}</p>
                </div>
                <Switch checked={twoFactor} onCheckedChange={(v) => { setTwoFactor(v); toast.success(v ? t("settings.twoFactorOn") : t("settings.twoFactorOff")); }} />
              </div>
              <div className="rounded-lg border p-4">
                <p className="text-sm font-medium">{t("settings.activeSessions")}</p>
                <p className="text-xs text-muted-foreground mt-1">{t("settings.currentSession")}</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="language" className="mt-4">
          <Card>
            <CardHeader><CardTitle>{t("settings.language")}</CardTitle></CardHeader>
            <CardContent>
              <Select value={locale} onValueChange={(v) => setLocale((v ?? "en") as Locale)}>
                <SelectTrigger className="w-[200px]"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">{t("settings.english")}</SelectItem>
                  <SelectItem value="ar">{t("settings.arabic")}</SelectItem>
                </SelectContent>
              </Select>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="privacy" className="mt-4">
          <Card>
            <CardHeader><CardTitle>{t("settings.privacy")}</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <Button variant="outline" onClick={() => toast.success(t("settings.exportStarted"))}>{t("settings.exportData")}</Button>
              <Button variant="destructive" onClick={() => setDeleteAccount(true)}>{t("settings.deleteAccount")}</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="account" className="mt-4">
          <Card>
            <CardHeader><CardTitle>{t("settings.accountPrefs")}</CardTitle></CardHeader>
            <CardContent className="space-y-4 max-w-md">
              <div className="space-y-2">
                <Label>{t("common.email")}</Label>
                <input className="flex h-9 w-full rounded-lg border bg-transparent px-3 text-sm" defaultValue="alex.morgan@company.com" />
              </div>
              <div className="space-y-2">
                <Label>{t("profile.timezone")}</Label>
                <Select defaultValue="pst">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pst">{t("settings.tzPst")}</SelectItem>
                    <SelectItem value="est">{t("settings.tzEst")}</SelectItem>
                    <SelectItem value="utc">{t("settings.tzUtc")}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={handleSave} disabled={loading}>
                {loading && <Loader2 className="me-2 size-4 animate-spin" />} {t("settings.saveAccount")}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <ConfirmDialog
        open={deleteAccount}
        onOpenChange={setDeleteAccount}
        title={t("settings.deleteAccount")}
        description={t("settings.deleteAccountDesc")}
        onConfirm={() => { toast.error(t("settings.deleteRequested")); setDeleteAccount(false); }}
        destructive
        confirmLabel={t("settings.deleteAccount")}
      />
    </div>
  );
}
