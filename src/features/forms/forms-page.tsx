"use client";

import { useMemo, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2 } from "lucide-react";
import { ar as arDateLocale } from "date-fns/locale";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { PageHeader } from "@/components/common/page-header";
import { toast } from "@/lib/toast";
import { cn } from "@/lib/utils";
import { useLocale } from "@/i18n/use-locale";

type Translate = (key: string, vars?: Record<string, string | number>) => string;

function createFormSchema(t: Translate) {
  return z.object({
    text: z.string().min(2, t("forms.minChars", { n: 2 })),
    email: z.string().email(t("forms.invalidEmail")),
    password: z.string().min(8, t("forms.minPassword")),
    number: z.coerce.number().min(1, t("forms.minNumber")),
    phone: z.string().min(10, t("forms.invalidPhone")),
    select: z.string().min(1, t("forms.selectOption")),
    multiSelect: z.array(z.string()).min(1, t("forms.selectOne")),
    checkbox: z.boolean(),
    radio: z.string().min(1, t("forms.selectOption")),
    switchField: z.boolean(),
    date: z.date({ message: t("forms.dateRequired") }),
    time: z.string().min(1, t("forms.timeRequired")),
    textarea: z.string().min(10, t("forms.minChars", { n: 10 })),
    terms: z.literal(true, { message: t("forms.acceptTerms") }),
  });
}

type FormValues = z.infer<ReturnType<typeof createFormSchema>>;

const defaultValues: FormValues = {
  text: "",
  email: "",
  password: "",
  number: 0,
  phone: "",
  select: "",
  multiSelect: [],
  checkbox: false,
  radio: "",
  switchField: false,
  date: undefined as unknown as Date,
  time: "",
  textarea: "",
  terms: undefined as unknown as true,
};

function FormsPageInner() {
  const { locale, t } = useLocale();
  const [loading, setLoading] = useState(false);
  const [fileName, setFileName] = useState("");
  const [imagePreview, setImagePreview] = useState("");
  const dateLocale = locale === "ar" ? arDateLocale : undefined;

  const schema = useMemo(() => createFormSchema(t), [t]);

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues,
  });

  const onSubmit = async (data: FormValues) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    toast.success(t("forms.success"));
    console.log(data);
  };

  const multiOptions = [
    { value: "Design", label: t("forms.design") },
    { value: "Development", label: t("forms.development") },
    { value: "Marketing", label: t("forms.marketing") },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title={t("forms.title")} description={t("forms.description")} />

      <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>{t("forms.textInputs")}</CardTitle>
            <CardDescription>{t("forms.textInputsDesc")}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>{t("forms.textInput")} *</Label>
              <Input {...form.register("text")} placeholder={t("forms.enterText")} />
              {form.formState.errors.text && <p className="text-xs text-destructive">{form.formState.errors.text.message}</p>}
            </div>
            <div className="space-y-2">
              <Label>{t("forms.email")} *</Label>
              <Input type="email" {...form.register("email")} placeholder="you@example.com" />
              {form.formState.errors.email && <p className="text-xs text-destructive">{form.formState.errors.email.message}</p>}
            </div>
            <div className="space-y-2">
              <Label>{t("forms.password")} *</Label>
              <Input type="password" {...form.register("password")} placeholder="••••••••" />
              {form.formState.errors.password && <p className="text-xs text-destructive">{form.formState.errors.password.message}</p>}
            </div>
            <div className="space-y-2">
              <Label>{t("forms.number")} *</Label>
              <Input type="number" {...form.register("number")} />
              {form.formState.errors.number && <p className="text-xs text-destructive">{form.formState.errors.number.message}</p>}
            </div>
            <div className="space-y-2">
              <Label>{t("forms.phone")} *</Label>
              <Input {...form.register("phone")} placeholder="+1 (555) 000-0000" />
              {form.formState.errors.phone && <p className="text-xs text-destructive">{form.formState.errors.phone.message}</p>}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>{t("forms.selection")}</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>{t("forms.select")} *</Label>
              <Controller control={form.control} name="select" render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger><SelectValue placeholder={t("forms.choose")} /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="option1">{t("forms.option1")}</SelectItem>
                    <SelectItem value="option2">{t("forms.option2")}</SelectItem>
                    <SelectItem value="option3">{t("forms.option3")}</SelectItem>
                  </SelectContent>
                </Select>
              )} />
              {form.formState.errors.select && <p className="text-xs text-destructive">{form.formState.errors.select.message}</p>}
            </div>
            <div className="space-y-2">
              <Label>{t("forms.multiSelect")} *</Label>
              <div className="flex flex-wrap gap-2">
                {multiOptions.map((opt) => (
                  <label key={opt.value} className="flex items-center gap-2 text-sm">
                    <Checkbox
                      checked={form.watch("multiSelect")?.includes(opt.value)}
                      onCheckedChange={(checked) => {
                        const current = form.getValues("multiSelect") || [];
                        form.setValue("multiSelect", checked ? [...current, opt.value] : current.filter((v) => v !== opt.value));
                      }}
                    />
                    {opt.label}
                  </label>
                ))}
              </div>
              {form.formState.errors.multiSelect && <p className="text-xs text-destructive">{form.formState.errors.multiSelect.message}</p>}
            </div>
            <div className="flex items-center gap-2">
              <Controller control={form.control} name="checkbox" render={({ field }) => (
                <Checkbox checked={field.value} onCheckedChange={field.onChange} />
              )} />
              <Label>{t("forms.checkbox")}</Label>
            </div>
            <div className="space-y-2">
              <Label>{t("forms.radio")} *</Label>
              <Controller control={form.control} name="radio" render={({ field }) => (
                <RadioGroup value={field.value} onValueChange={field.onChange}>
                  <div className="flex items-center gap-2"><RadioGroupItem value="a" id="a" /><Label htmlFor="a">{t("forms.optionA")}</Label></div>
                  <div className="flex items-center gap-2"><RadioGroupItem value="b" id="b" /><Label htmlFor="b">{t("forms.optionB")}</Label></div>
                </RadioGroup>
              )} />
              {form.formState.errors.radio && <p className="text-xs text-destructive">{form.formState.errors.radio.message}</p>}
            </div>
            <div className="flex items-center justify-between">
              <Label>{t("forms.switch")}</Label>
              <Controller control={form.control} name="switchField" render={({ field }) => (
                <Switch checked={field.value} onCheckedChange={field.onChange} />
              )} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>{t("forms.dateTime")}</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>{t("forms.datePicker")} *</Label>
              <Controller control={form.control} name="date" render={({ field }) => (
                <Popover>
                  <PopoverTrigger className={cn("inline-flex h-9 w-full items-center justify-start rounded-lg border px-3 text-sm", !field.value && "text-muted-foreground")}>
                    {field.value ? format(field.value, "PPP", { locale: dateLocale }) : t("forms.pickDate")}
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar mode="single" selected={field.value} onSelect={field.onChange} locale={dateLocale} />
                  </PopoverContent>
                </Popover>
              )} />
              {form.formState.errors.date && <p className="text-xs text-destructive">{form.formState.errors.date.message}</p>}
            </div>
            <div className="space-y-2">
              <Label>{t("forms.timePicker")} *</Label>
              <Input type="time" {...form.register("time")} />
              {form.formState.errors.time && <p className="text-xs text-destructive">{form.formState.errors.time.message}</p>}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>{t("forms.textFiles")}</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>{t("forms.textarea")} *</Label>
              <Textarea {...form.register("textarea")} placeholder={t("forms.enterMessage")} rows={4} />
              {form.formState.errors.textarea && <p className="text-xs text-destructive">{form.formState.errors.textarea.message}</p>}
            </div>
            <div className="space-y-2">
              <Label>{t("forms.fileUpload")}</Label>
              <div className="flex items-center gap-2">
                <Input type="file" onChange={(e) => setFileName(e.target.files?.[0]?.name ?? "")} />
                {fileName && <span className="text-xs text-muted-foreground">{fileName}</span>}
              </div>
            </div>
            <div className="space-y-2">
              <Label>{t("forms.imageUpload")}</Label>
              <Input type="file" accept="image/*" onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) { const reader = new FileReader(); reader.onload = (ev) => setImagePreview(ev.target?.result as string); reader.readAsDataURL(file); }
              }} />
              {imagePreview && <img src={imagePreview} alt={t("forms.preview")} className="mt-2 size-20 rounded-lg object-cover" />}
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-4">
              <Controller control={form.control} name="terms" render={({ field }) => (
                <Checkbox checked={field.value === true} onCheckedChange={(v) => field.onChange(v ? true : undefined)} />
              )} />
              <Label>{t("forms.terms")} *</Label>
            </div>
            {form.formState.errors.terms && <p className="text-xs text-destructive mb-4">{form.formState.errors.terms.message}</p>}
            <Button type="submit" disabled={loading}>
              {loading && <Loader2 className="me-2 size-4 animate-spin" />}
              {t("forms.submit")}
            </Button>
          </CardContent>
        </Card>
      </form>
    </div>
  );
}

export function FormsPage() {
  const { locale } = useLocale();
  return <FormsPageInner key={locale} />;
}
