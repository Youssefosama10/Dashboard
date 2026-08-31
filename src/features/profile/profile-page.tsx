"use client";

import { useState } from "react";
import { Loader2, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PageHeader } from "@/components/common/page-header";
import { UserAvatar } from "@/components/common/user-avatar";
import { userProfile as initialProfile } from "@/data/mock";
import { toast } from "@/lib/toast";
import { useLocale } from "@/i18n/use-locale";
import type { Locale } from "@/i18n/types";
import type { UserProfile } from "@/types";

const socialKeys = ["twitter", "linkedin", "github", "website"] as const;

export function ProfilePage() {
  const { locale, setLocale, t } = useLocale();
  const [profile, setProfile] = useState<UserProfile>(initialProfile);
  const [avatarPreview, setAvatarPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [password, setPassword] = useState({ current: "", new: "", confirm: "" });

  const handleSave = async (section: string) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    toast.success(t("profile.saved", { section }));
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => setAvatarPreview(ev.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader title={t("profile.title")} description={t("profile.description")} />

      <div className="flex items-center gap-6">
        <div className="relative">
          <UserAvatar name={profile.name} src={avatarPreview || profile.avatar} className="size-20" />
          <label className="absolute bottom-0 end-0 flex size-7 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm">
            <Camera className="size-3.5" />
            <input type="file" accept="image/*" className="sr-only" onChange={handleAvatarChange} />
          </label>
        </div>
        <div>
          <h2 className="text-xl font-semibold">{profile.name}</h2>
          <p className="text-sm text-muted-foreground">{t("profile.roleAdmin")} · {profile.location}</p>
        </div>
      </div>

      <Tabs defaultValue="personal">
        <TabsList>
          <TabsTrigger value="personal">{t("profile.personal")}</TabsTrigger>
          <TabsTrigger value="social">{t("profile.social")}</TabsTrigger>
          <TabsTrigger value="password">{t("profile.password")}</TabsTrigger>
          <TabsTrigger value="preferences">{t("profile.preferences")}</TabsTrigger>
        </TabsList>

        <TabsContent value="personal" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>{t("profile.personalTitle")}</CardTitle>
              <CardDescription>{t("profile.personalDesc")}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2"><Label>{t("common.name")}</Label><Input value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} /></div>
                <div className="space-y-2"><Label>{t("common.email")}</Label><Input type="email" value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} /></div>
                <div className="space-y-2"><Label>{t("common.phone")}</Label><Input value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} /></div>
                <div className="space-y-2"><Label>{t("profile.location")}</Label><Input value={profile.location} onChange={(e) => setProfile({ ...profile, location: e.target.value })} /></div>
              </div>
              <div className="space-y-2"><Label>{t("profile.bio")}</Label><Textarea value={profile.bio === initialProfile.bio ? t("profile.bioText") : profile.bio} onChange={(e) => {
                const next = e.target.value;
                setProfile({
                  ...profile,
                  bio: next === t("profile.bioText") ? initialProfile.bio : next,
                });
              }} rows={3} /></div>
              <Button onClick={() => handleSave(t("profile.sectionPersonal"))} disabled={loading}>
                {loading && <Loader2 className="me-2 size-4 animate-spin" />} {t("profile.saveChanges")}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="social" className="mt-4">
          <Card>
            <CardHeader><CardTitle>{t("profile.social")}</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              {socialKeys.map((key) => (
                <div key={key} className="space-y-2">
                  <Label>{t(`profile.${key}`)}</Label>
                  <Input value={profile.social[key] ?? ""} onChange={(e) => setProfile({ ...profile, social: { ...profile.social, [key]: e.target.value } })} />
                </div>
              ))}
              <Button onClick={() => handleSave(t("profile.sectionSocial"))} disabled={loading}>
                {loading && <Loader2 className="me-2 size-4 animate-spin" />} {t("profile.saveChanges")}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="password" className="mt-4">
          <Card>
            <CardHeader><CardTitle>{t("profile.passwordTitle")}</CardTitle></CardHeader>
            <CardContent className="space-y-4 max-w-md">
              <div className="space-y-2"><Label>{t("profile.currentPassword")}</Label><Input type="password" value={password.current} onChange={(e) => setPassword({ ...password, current: e.target.value })} /></div>
              <div className="space-y-2"><Label>{t("profile.newPassword")}</Label><Input type="password" value={password.new} onChange={(e) => setPassword({ ...password, new: e.target.value })} /></div>
              <div className="space-y-2"><Label>{t("profile.confirmPassword")}</Label><Input type="password" value={password.confirm} onChange={(e) => setPassword({ ...password, confirm: e.target.value })} /></div>
              <Button onClick={() => {
                if (password.new.length < 8) { toast.error(t("profile.passwordTooShort")); return; }
                if (password.new !== password.confirm) { toast.error(t("profile.passwordMismatch")); return; }
                handleSave(t("profile.sectionPassword"));
                setPassword({ current: "", new: "", confirm: "" });
              }} disabled={loading}>
                {loading && <Loader2 className="me-2 size-4 animate-spin" />} {t("profile.updatePassword")}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="preferences" className="mt-4">
          <Card>
            <CardHeader><CardTitle>{t("profile.preferences")}</CardTitle></CardHeader>
            <CardContent className="space-y-4 max-w-md">
              <div className="space-y-2"><Label>{t("profile.timezone")}</Label><Input defaultValue="America/Los_Angeles" /></div>
              <div className="space-y-2">
                <Label>{t("profile.language")}</Label>
                <Select value={locale} onValueChange={(v) => setLocale((v ?? "en") as Locale)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">{t("settings.english")}</SelectItem>
                    <SelectItem value="ar">{t("settings.arabic")}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={() => handleSave(t("profile.sectionPreferences"))} disabled={loading}>
                {loading && <Loader2 className="me-2 size-4 animate-spin" />} {t("profile.savePreferences")}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
