"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import listPlugin from "@fullcalendar/list";
import arLocale from "@fullcalendar/core/locales/ar";
import type { EventClickArg, EventDropArg, DateSelectArg, EventInput } from "@fullcalendar/core";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PageHeader } from "@/components/common/page-header";
import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { calendarEvents as initialEvents } from "@/data/mock";
import { toast } from "@/lib/toast";
import { useLocale } from "@/i18n/use-locale";
import { lookup, translateEventDescription, translateEventTitle, resolveCanonical } from "@/i18n/helpers";
import type { CalendarEvent } from "@/types";
import "./calendar.css";

const categories = ["Meeting", "Work", "Personal", "Event"];

export function CalendarPage() {
  const { locale, dir, t } = useLocale();
  const calendarRef = useRef<FullCalendar>(null);
  const [events, setEvents] = useState<CalendarEvent[]>(initialEvents);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [form, setForm] = useState<Partial<CalendarEvent>>({});
  const [sourceEvent, setSourceEvent] = useState<CalendarEvent | null>(null);
  const [isNew, setIsNew] = useState(false);

  const toEventInput = useCallback(
    (e: CalendarEvent): EventInput => ({
      id: e.id,
      title: translateEventTitle(t, e.id, e.title),
      start: e.start,
      end: e.end,
      allDay: e.allDay,
      extendedProps: { category: e.category, description: e.description },
    }),
    [t],
  );

  const calendarEvents = useMemo(() => events.map(toEventInput), [events, toEventInput]);

  const openNew = (start?: string, end?: string) => {
    setSourceEvent(null);
    setForm({
      id: `evt-${Date.now()}`,
      title: "",
      start: start ?? new Date().toISOString(),
      end: end ?? new Date(Date.now() + 3600000).toISOString(),
      category: "Work",
      description: "",
    });
    setIsNew(true);
    setDialogOpen(true);
  };

  const handleDateSelect = (info: DateSelectArg) => {
    openNew(info.startStr, info.endStr);
  };

  const handleEventClick = (info: EventClickArg) => {
    const evt = events.find((e) => e.id === info.event.id);
    if (evt) {
      setSourceEvent(evt);
      setForm({
        ...evt,
        title: translateEventTitle(t, evt.id, evt.title),
        description: translateEventDescription(t, evt.id, evt.description ?? ""),
      });
      setIsNew(false);
      setDialogOpen(true);
    }
  };

  const handleEventDrop = (info: EventDropArg) => {
    setEvents((prev) =>
      prev.map((e) =>
        e.id === info.event.id
          ? { ...e, start: info.event.startStr, end: info.event.endStr ?? e.end }
          : e,
      ),
    );
    toast.success(t("calendar.moved"));
  };

  const handleEventResize = useCallback((info: { event: { id: string; startStr: string; endStr: string } }) => {
    setEvents((prev) =>
      prev.map((e) =>
        e.id === info.event.id
          ? { ...e, start: info.event.startStr, end: info.event.endStr }
          : e,
      ),
    );
    toast.success(t("calendar.resized"));
  }, [t]);

  const handleSave = () => {
    if (!form.title) { toast.error(t("calendar.titleRequired")); return; }
    const title = sourceEvent
      ? resolveCanonical(
          form.title,
          sourceEvent.title,
          translateEventTitle(t, sourceEvent.id, sourceEvent.title),
        )
      : form.title;
    const description = sourceEvent
      ? resolveCanonical(
          form.description ?? "",
          sourceEvent.description ?? "",
          translateEventDescription(t, sourceEvent.id, sourceEvent.description ?? ""),
        )
      : form.description;
    const event: CalendarEvent = {
      id: form.id!,
      title,
      start: form.start!,
      end: form.end!,
      category: form.category ?? "Work",
      description,
      allDay: form.allDay,
    };
    if (isNew) {
      setEvents((prev) => [...prev, event]);
      toast.success(t("calendar.created"));
    } else {
      setEvents((prev) => prev.map((e) => (e.id === event.id ? event : e)));
      toast.success(t("calendar.updated"));
    }
    setSourceEvent(null);
    setDialogOpen(false);
  };

  const handleDelete = () => {
    if (deleteId) {
      setEvents((prev) => prev.filter((e) => e.id !== deleteId));
      toast.success(t("calendar.deleted"));
      setDeleteId(null);
      setDialogOpen(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader title={t("calendar.title")} description={t("calendar.description")}>
        <Button onClick={() => openNew()}><Plus className="me-2 size-4" /> {t("calendar.newEvent")}</Button>
      </PageHeader>

      <div className="rounded-lg border bg-card p-4 [&_.fc]:--fc-border-color:var(--border) [&_.fc-button]:bg-primary [&_.fc-button]:border-primary [&_.fc-button-active]:bg-primary/80 [&_.fc-event]:border-0 [&_.fc-event]:bg-primary/90">
        <FullCalendar
          key={locale}
          ref={calendarRef}
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin, listPlugin]}
          initialView="dayGridMonth"
          locale={locale === "ar" ? arLocale : "en"}
          direction={dir}
          headerToolbar={{
            start: "prev,next today",
            center: "title",
            end: "dayGridMonth,timeGridWeek,timeGridDay,listWeek",
          }}
          events={calendarEvents}
          editable
          selectable
          selectMirror
          dayMaxEvents
          weekends
          select={handleDateSelect}
          eventClick={handleEventClick}
          eventDrop={handleEventDrop}
          eventResize={handleEventResize}
          height="auto"
        />
      </div>

      <Dialog open={dialogOpen} onOpenChange={(open) => { setDialogOpen(open); if (!open) setSourceEvent(null); }}>
        <DialogContent>
          <DialogHeader><DialogTitle>{isNew ? t("calendar.create") : t("calendar.edit")}</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2"><Label>{t("calendar.eventTitle")} *</Label><Input value={form.title ?? ""} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder={t("calendar.gym")} /></div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2"><Label>{t("calendar.start")}</Label><Input type="datetime-local" value={form.start?.slice(0, 16) ?? ""} onChange={(e) => setForm({ ...form, start: new Date(e.target.value).toISOString() })} /></div>
              <div className="space-y-2"><Label>{t("calendar.end")}</Label><Input type="datetime-local" value={form.end?.slice(0, 16) ?? ""} onChange={(e) => setForm({ ...form, end: new Date(e.target.value).toISOString() })} /></div>
            </div>
            <div className="space-y-2">
              <Label>{t("calendar.category")}</Label>
              <Select value={form.category ?? "Work"} onValueChange={(v) => setForm({ ...form, category: v ?? "Work" })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {categories.map((c) => (
                    <SelectItem key={c} value={c}>{lookup(t, `calendar.categories.${c}`, c)}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2"><Label>{t("calendar.descriptionLabel")}</Label><Textarea value={form.description ?? ""} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
          </div>
          <DialogFooter className="gap-2">
            {!isNew && <Button variant="destructive" onClick={() => setDeleteId(form.id ?? null)}>{t("common.delete")}</Button>}
            <Button variant="outline" onClick={() => setDialogOpen(false)}>{t("common.cancel")}</Button>
            <Button onClick={handleSave}>{isNew ? t("common.create") : t("common.save")}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <ConfirmDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)} title={t("calendar.deleteTitle")} description={t("calendar.deleteDesc")} onConfirm={handleDelete} destructive />
    </div>
  );
}
