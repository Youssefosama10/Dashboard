"use client";

import { useMemo, useState } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal, Eye, XCircle, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import { PageHeader } from "@/components/common/page-header";
import { SearchInput } from "@/components/common/search-input";
import { StatusBadge } from "@/components/common/status-badge";
import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { EmptyState } from "@/components/common/empty-state";
import { DataTable } from "@/components/data-table/data-table";
import { DataTableColumnHeader } from "@/components/data-table/data-table-column-header";
import { orders as initialOrders } from "@/data/mock/orders";
import { formatCurrency, formatDate } from "@/lib/format";
import { toast } from "@/lib/toast";
import { useLocale } from "@/i18n/use-locale";
import { lookup } from "@/i18n/helpers";
import type { Order, OrderStatus } from "@/types";

const statusOptions: OrderStatus[] = ["pending", "processing", "shipped", "completed", "cancelled"];

export function OrdersPage() {
  const { locale, dir, t } = useLocale();
  const [data, setData] = useState<Order[]>(initialOrders);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [viewOrder, setViewOrder] = useState<Order | null>(null);
  const [cancelId, setCancelId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return data.filter((o) => {
      const matchSearch =
        !search ||
        o.id.toLowerCase().includes(search.toLowerCase()) ||
        o.customerName.toLowerCase().includes(search.toLowerCase());
      const matchStatus = statusFilter === "all" || o.status === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [data, search, statusFilter]);

  const updateStatus = (id: string, status: OrderStatus) => {
    setData((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    toast.success(t("orders.statusUpdated", { status: t(`status.${status}`) }));
  };

  const columns: ColumnDef<Order>[] = useMemo(
    () => [
      {
        accessorKey: "id",
        header: ({ column }) => <DataTableColumnHeader column={column} title={t("orders.orderId")} />,
        cell: ({ row }) => <span className="font-mono text-sm">{row.original.id}</span>,
      },
      { accessorKey: "customerName", header: t("orders.customer") },
      {
        accessorKey: "date",
        header: ({ column }) => <DataTableColumnHeader column={column} title={t("common.date")} />,
        cell: ({ row }) => formatDate(row.original.date, locale),
      },
      {
        accessorKey: "total",
        header: ({ column }) => <DataTableColumnHeader column={column} title={t("common.total")} />,
        cell: ({ row }) => formatCurrency(row.original.total, locale),
      },
      {
        accessorKey: "paymentMethod",
        header: t("orders.payment"),
        cell: ({ row }) => lookup(t, `orders.paymentMethods.${row.original.paymentMethod}`, row.original.paymentMethod.replace(/_/g, " ")),
      },
      {
        accessorKey: "status",
        header: t("common.status"),
        cell: ({ row }) => (
          <Select value={row.original.status} onValueChange={(v) => updateStatus(row.original.id, v as OrderStatus)}>
            <SelectTrigger className="h-8 w-[130px] border-0 bg-transparent p-0 shadow-none">
              <StatusBadge status={row.original.status} />
            </SelectTrigger>
            <SelectContent>
              {statusOptions.map((s) => <SelectItem key={s} value={s}>{t(`status.${s}`)}</SelectItem>)}
            </SelectContent>
          </Select>
        ),
      },
      {
        id: "actions",
        cell: ({ row }) => (
          <DropdownMenu>
            <DropdownMenuTrigger className="inline-flex size-8 items-center justify-center rounded-lg hover:bg-muted" aria-label={t("common.actions")}>
              <MoreHorizontal className="size-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setViewOrder(row.original)}>
                <Eye className="me-2 size-4" /> {t("common.view")}
              </DropdownMenuItem>
              {row.original.status !== "cancelled" && (
                <DropdownMenuItem onClick={() => setCancelId(row.original.id)} className="text-destructive">
                  <XCircle className="me-2 size-4" /> {t("orders.cancel")}
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        ),
      },
    ],
    [t, locale],
  );

  const handleCancel = () => {
    if (cancelId) {
      updateStatus(cancelId, "cancelled");
      setCancelId(null);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader title={t("orders.title")} description={t("orders.description")} />

      <div className="flex flex-wrap gap-2">
        {["all", ...statusOptions].map((s) => (
          <Button
            key={s}
            variant={statusFilter === s ? "secondary" : "outline"}
            size="sm"
            onClick={() => setStatusFilter(s)}
          >
            {s === "all" ? t("common.all") : t(`status.${s}`)}
          </Button>
        ))}
      </div>

      <SearchInput value={search} onChange={setSearch} placeholder={t("orders.search")} className="max-w-xs" />

      {filtered.length === 0 ? (
        <EmptyState icon={ShoppingCart} title={t("orders.emptyTitle")} description={t("orders.emptyDesc")} />
      ) : (
        <DataTable columns={columns} data={filtered} />
      )}

      <Sheet open={!!viewOrder} onOpenChange={() => setViewOrder(null)}>
        <SheetContent side={dir === "rtl" ? "left" : "right"}>
          <SheetHeader><SheetTitle>{t("orders.details")}</SheetTitle></SheetHeader>
          {viewOrder && (
            <div className="mt-6 space-y-4 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">{t("orders.orderId")}</span><span className="font-mono">{viewOrder.id}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">{t("orders.customer")}</span><span>{viewOrder.customerName}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">{t("common.date")}</span><span>{formatDate(viewOrder.date, locale)}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">{t("orders.items")}</span><span>{viewOrder.items}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">{t("orders.payment")}</span><span>{lookup(t, `orders.paymentMethods.${viewOrder.paymentMethod}`, viewOrder.paymentMethod.replace(/_/g, " "))}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">{t("common.status")}</span><StatusBadge status={viewOrder.status} /></div>
              <div className="flex justify-between border-t pt-4"><span className="font-medium">{t("common.total")}</span><span className="font-bold">{formatCurrency(viewOrder.total, locale)}</span></div>
            </div>
          )}
        </SheetContent>
      </Sheet>

      <ConfirmDialog open={!!cancelId} onOpenChange={() => setCancelId(null)} title={t("orders.cancelTitle")} description={t("orders.cancelDesc")} onConfirm={handleCancel} destructive confirmLabel={t("orders.cancelConfirm")} />
    </div>
  );
}
