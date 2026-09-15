"use client";

import { useState } from "react";
import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Plus, GripVertical, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { UserAvatar } from "@/components/common/user-avatar";
import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { kanbanTasks as initialTasks } from "@/data/mock";
import { formatDate } from "@/lib/format";
import { toast } from "@/lib/toast";
import { cn } from "@/lib/utils";
import { useLocale } from "@/i18n/use-locale";
import { translateKanbanTag, translateTaskDescription, translateTaskTitle, resolveCanonical } from "@/i18n/helpers";
import type { KanbanTask, KanbanColumn, Priority } from "@/types";

const columnIds: { id: KanbanColumn; titleKey: string }[] = [
  { id: "todo", titleKey: "kanban.todo" },
  { id: "in_progress", titleKey: "kanban.inProgress" },
  { id: "review", titleKey: "kanban.review" },
  { id: "done", titleKey: "kanban.done" },
];

const priorities: Priority[] = ["low", "medium", "high", "urgent"];

const priorityColors: Record<Priority, string> = {
  low: "bg-zinc-500/10 text-zinc-600",
  medium: "bg-blue-500/10 text-blue-600",
  high: "bg-amber-500/10 text-amber-600",
  urgent: "bg-red-500/10 text-red-600",
};

function TaskCard({ task, onEdit, onDelete }: { task: KanbanTask; onEdit: () => void; onDelete: () => void }) {
  const { locale, t } = useLocale();
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: task.id });

  return (
    <Card ref={setNodeRef} style={{ transform: CSS.Transform.toString(transform), transition }} className={cn("cursor-grab active:cursor-grabbing", isDragging && "opacity-50 shadow-lg")}>
      <CardContent className="p-3 space-y-2">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-start gap-2 flex-1">
            <button {...attributes} {...listeners} className="mt-0.5 text-muted-foreground hover:text-foreground" aria-label={t("kanban.drag")}>
              <GripVertical className="size-4" />
            </button>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium leading-tight">{translateTaskTitle(t, task.id, task.title)}</p>
              <p className="text-xs text-muted-foreground line-clamp-2 mt-1">
                {translateTaskDescription(t, task.id, task.description)}
              </p>
            </div>
          </div>
          <div className="flex gap-1">
            <button onClick={onEdit} className="text-muted-foreground hover:text-foreground" aria-label={t("common.edit")}><Pencil className="size-3.5" /></button>
            <button onClick={onDelete} className="text-muted-foreground hover:text-destructive" aria-label={t("common.delete")}><Trash2 className="size-3.5" /></button>
          </div>
        </div>
        <div className="flex flex-wrap gap-1">
          <Badge variant="secondary" className={cn("text-[10px]", priorityColors[task.priority])}>{t(`priority.${task.priority}`)}</Badge>
          {task.labels.map((l) => <Badge key={l} variant="outline" className="text-[10px]">{translateKanbanTag(t, l)}</Badge>)}
        </div>
        <div className="flex items-center justify-between pt-1">
          <span className="text-[10px] text-muted-foreground">{formatDate(task.dueDate, locale)}</span>
          <UserAvatar name={task.assignee} className="size-6" />
        </div>
      </CardContent>
    </Card>
  );
}

function KanbanColumnView({ column, tasks, onEdit, onDelete, onAdd }: {
  column: (typeof columnIds)[0];
  tasks: KanbanTask[];
  onEdit: (task: KanbanTask) => void;
  onDelete: (id: string) => void;
  onAdd: (column: KanbanColumn) => void;
}) {
  const { t } = useLocale();
  const title = t(column.titleKey);

  return (
    <div className="flex flex-col min-w-[280px] flex-1">
      <div className="flex items-center justify-between mb-3 px-1">
        <div className="flex items-center gap-2">
          <h3 className="font-medium text-sm">{title}</h3>
          <Badge variant="secondary" className="text-xs">{tasks.length}</Badge>
        </div>
        <Button variant="ghost" size="icon" className="size-7" onClick={() => onAdd(column.id)} aria-label={t("kanban.addTo", { column: title })}>
          <Plus className="size-4" />
        </Button>
      </div>
      <SortableContext items={tasks.map((task) => task.id)} strategy={verticalListSortingStrategy}>
        <div className="flex-1 space-y-2 rounded-lg bg-muted/30 p-2 min-h-[400px]">
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} onEdit={() => onEdit(task)} onDelete={() => onDelete(task.id)} />
          ))}
        </div>
      </SortableContext>
    </div>
  );
}

export function KanbanPage() {
  const { t } = useLocale();
  const [tasks, setTasks] = useState<KanbanTask[]>(initialTasks);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [editTask, setEditTask] = useState<KanbanTask | null>(null);
  const [sourceTask, setSourceTask] = useState<KanbanTask | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor),
  );

  const handleDragStart = (event: DragStartEvent) => setActiveId(event.active.id as string);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);
    if (!over) return;

    const activeTask = tasks.find((task) => task.id === active.id);
    if (!activeTask) return;

    const overColumn = columnIds.find((c) => c.id === over.id)?.id
      ?? tasks.find((task) => task.id === over.id)?.column;

    if (overColumn && overColumn !== activeTask.column) {
      setTasks((prev) => prev.map((task) => task.id === active.id ? { ...task, column: overColumn } : task));
      toast.success(t("kanban.moved"));
    }
  };

  const openNew = (column: KanbanColumn) => {
    setSourceTask(null);
    setEditTask({
      id: `task-${Date.now()}`,
      title: "",
      description: "",
      priority: "medium",
      labels: [],
      dueDate: new Date().toISOString().split("T")[0],
      assignee: "Youssef Osama",
      column,
    });
    setIsNew(true);
  };

  const openEdit = (task: KanbanTask) => {
    setSourceTask(task);
    setEditTask({
      ...task,
      title: translateTaskTitle(t, task.id, task.title),
      description: translateTaskDescription(t, task.id, task.description),
    });
    setIsNew(false);
  };

  const handleSave = () => {
    if (!editTask?.title) { toast.error(t("kanban.titleRequired")); return; }
    const saved: KanbanTask = sourceTask
      ? {
          ...editTask,
          title: resolveCanonical(
            editTask.title,
            sourceTask.title,
            translateTaskTitle(t, sourceTask.id, sourceTask.title),
          ),
          description: resolveCanonical(
            editTask.description,
            sourceTask.description,
            translateTaskDescription(t, sourceTask.id, sourceTask.description),
          ),
        }
      : editTask;
    if (isNew) {
      setTasks((prev) => [...prev, saved]);
      toast.success(t("kanban.created"));
    } else {
      setTasks((prev) => prev.map((task) => task.id === saved.id ? saved : task));
      toast.success(t("kanban.updated"));
    }
    setEditTask(null);
    setSourceTask(null);
  };

  const handleDelete = () => {
    if (deleteId) {
      setTasks((prev) => prev.filter((task) => task.id !== deleteId));
      toast.success(t("kanban.deleted"));
      setDeleteId(null);
    }
  };

  const activeTask = activeId ? tasks.find((task) => task.id === activeId) : null;

  return (
    <div className="space-y-6">
      <PageHeader title={t("kanban.title")} description={t("kanban.description")} />

      <DndContext sensors={sensors} collisionDetection={closestCorners} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
        <div className="flex gap-4 overflow-x-auto pb-4">
          {columnIds.map((col) => (
            <KanbanColumnView
              key={col.id}
              column={col}
              tasks={tasks.filter((task) => task.column === col.id)}
              onEdit={openEdit}
              onDelete={setDeleteId}
              onAdd={openNew}
            />
          ))}
        </div>
        <DragOverlay>
          {activeTask && (
            <Card className="w-[280px] shadow-xl rotate-2">
              <CardHeader className="p-3 pb-0">
                <CardTitle className="text-sm">{translateTaskTitle(t, activeTask.id, activeTask.title)}</CardTitle>
              </CardHeader>
            </Card>
          )}
        </DragOverlay>
      </DndContext>

      <Dialog open={!!editTask} onOpenChange={() => { setEditTask(null); setSourceTask(null); }}>
        <DialogContent>
          <DialogHeader><DialogTitle>{isNew ? t("kanban.addTask") : t("kanban.editTask")}</DialogTitle></DialogHeader>
          {editTask && (
            <div className="space-y-4">
              <div className="space-y-2"><Label>{t("kanban.taskTitle")} *</Label><Input value={editTask.title} onChange={(e) => setEditTask({ ...editTask, title: e.target.value })} /></div>
              <div className="space-y-2"><Label>{t("kanban.descriptionLabel")}</Label><Textarea value={editTask.description} onChange={(e) => setEditTask({ ...editTask, description: e.target.value })} /></div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>{t("kanban.priority")}</Label>
                  <Select value={editTask.priority} onValueChange={(v) => setEditTask({ ...editTask, priority: v as Priority })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {priorities.map((p) => <SelectItem key={p} value={p}>{t(`priority.${p}`)}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2"><Label>{t("kanban.dueDate")}</Label><Input type="date" value={editTask.dueDate} onChange={(e) => setEditTask({ ...editTask, dueDate: e.target.value })} /></div>
              </div>
              <div className="space-y-2"><Label>{t("kanban.assignee")}</Label><Input value={editTask.assignee} onChange={(e) => setEditTask({ ...editTask, assignee: e.target.value })} /></div>
              <div className="space-y-2"><Label>{t("kanban.labels")}</Label><Input value={editTask.labels.join(", ")} onChange={(e) => setEditTask({ ...editTask, labels: e.target.value.split(",").map((s) => s.trim()).filter(Boolean) })} /></div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditTask(null)}>{t("common.cancel")}</Button>
            <Button onClick={handleSave}>{isNew ? t("common.create") : t("common.save")}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <ConfirmDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)} title={t("kanban.deleteTitle")} description={t("kanban.deleteDesc")} onConfirm={handleDelete} destructive />
    </div>
  );
}
