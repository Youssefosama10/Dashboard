"use client";

import { useMemo, useState } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal, Plus, Trash2, Eye, Pencil, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PageHeader } from "@/components/common/page-header";
import { SearchInput } from "@/components/common/search-input";
import { StatusBadge } from "@/components/common/status-badge";
import { UserAvatar } from "@/components/common/user-avatar";
import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { EmptyState } from "@/components/common/empty-state";
import { DataTable } from "@/components/data-table/data-table";
import { DataTableColumnHeader } from "@/components/data-table/data-table-column-header";
import { customers as initialCustomers } from "@/data/mock/customers";
import { formatCurrency } from "@/lib/format";
import { toast } from "@/lib/toast";
import { useLocale } from "@/i18n/use-locale";
import { translateCountry } from "@/i18n/helpers";
import type { Customer, Status } from "@/types";

const customerStatuses: Status[] = ["active", "inactive", "pending", "blocked"];

export function CustomersPage() {
  const { locale, t } = useLocale();
  const [data, setData] = useState<Customer[]>(initialCustomers);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selected, setSelected] = useState<Record<string, boolean>>({});
  const [viewCustomer, setViewCustomer] = useState<Customer | null>(null);
  const [editCustomer, setEditCustomer] = useState<Customer | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [bulkDelete, setBulkDelete] = useState(false);

  const filtered = useMemo(() => {
    return data.filter((c) => {
      const matchSearch =
        !search ||
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.email.toLowerCase().includes(search.toLowerCase());
      const matchStatus = statusFilter === "all" || c.status === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [data, search, statusFilter]);

  const selectedCount = Object.values(selected).filter(Boolean).length;

  const columns: ColumnDef<Customer>[] = useMemo(
    () => [
      {
        id: "select",
        header: ({ table }) => (
          <Checkbox
            checked={table.getIsAllPageRowsSelected()}
            onCheckedChange={(v) => table.toggleAllPageRowsSelected(!!v)}
            aria-label={t("common.selectAll")}
          />
        ),
        cell: ({ row }) => (
          <Checkbox
            checked={row.getIsSelected()}
            onCheckedChange={(v) => row.toggleSelected(!!v)}
            aria-label={t("common.selectRow")}
          />
        ),
        enableSorting: false,
      },
      {
        accessorKey: "name",
        header: ({ column }) => <DataTableColumnHeader column={column} title={t("common.name")} />,
        cell: ({ row }) => (
          <div className="flex items-center gap-3">
            <UserAvatar name={row.original.name} />
            <span className="font-medium">{row.original.name}</span>
          </div>
        ),
      },
      {
        accessorKey: "email",
        header: ({ column }) => <DataTableColumnHeader column={column} title={t("common.email")} />,
      },
      { accessorKey: "phone", header: t("common.phone") },
      {
        accessorKey: "country",
        header: t("customers.country"),
        cell: ({ row }) => translateCountry(t, row.original.country),
      },
      {
        accessorKey: "orders",
        header: ({ column }) => <DataTableColumnHeader column={column} title={t("customers.orders")} />,
      },
      {
        accessorKey: "revenue",
        header: ({ column }) => <DataTableColumnHeader column={column} title={t("customers.revenue")} />,
        cell: ({ row }) => formatCurrency(row.original.revenue, locale),
      },
      {
        accessorKey: "status",
        header: t("common.status"),
        cell: ({ row }) => <StatusBadge status={row.original.status} />,
      },
      {
        id: "actions",
        cell: ({ row }) => (
          <DropdownMenu>
            <DropdownMenuTrigger className="inline-flex size-8 items-center justify-center rounded-lg hover:bg-muted" aria-label={t("common.actions")}>
              <MoreHorizontal className="size-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setViewCustomer(row.original)}>
                <Eye className="me-2 size-4" /> {t("common.view")}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setEditCustomer({ ...row.original })}>
                <Pencil className="me-2 size-4" /> {t("common.edit")}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setDeleteId(row.original.id)} className="text-destructive">
                <Trash2 className="me-2 size-4" /> {t("common.delete")}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ),
      },
    ],
    [t, locale],
  );

  const handleDelete = () => {
    if (deleteId) {
      setData((prev) => prev.filter((c) => c.id !== deleteId));
      toast.success(t("customers.deleted"));
      setDeleteId(null);
    }
  };

  const handleBulkDelete = () => {
    const ids = Object.keys(selected).filter((k) => selected[k]);
    setData((prev) => prev.filter((c) => !ids.includes(c.id)));
    setSelected({});
    toast.success(t("customers.deletedCount", { n: ids.length }));
    setBulkDelete(false);
  };

  const handleSave = () => {
    if (!editCustomer) return;
    setData((prev) => prev.map((c) => (c.id === editCustomer.id ? editCustomer : c)));
    toast.success(t("customers.updated"));
    setEditCustomer(null);
  };

  return (
    <div className="space-y-6">
      <PageHeader title={t("customers.title")} description={t("customers.description")}>
        <Button onClick={() => toast.info(t("customers.addInfo"))}>
          <Plus className="me-2 size-4" /> {t("customers.add")}
        </Button>
      </PageHeader>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <SearchInput value={search} onChange={setSearch} placeholder={t("customers.search")} className="sm:max-w-xs" />
        <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v ?? "all")}>
          <SelectTrigger className="w-[140px]"><SelectValue placeholder={t("common.status")} /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("customers.allStatus")}</SelectItem>
            {customerStatuses.map((s) => (
              <SelectItem key={s} value={s}>{t(`status.${s}`)}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        {selectedCount > 0 && (
          <Button variant="destructive" size="sm" onClick={() => setBulkDelete(true)}>
            {t("customers.deleteSelected", { n: selectedCount })}
          </Button>
        )}
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={Users} title={t("customers.emptyTitle")} description={t("customers.emptyDesc")} />
      ) : (
        <DataTable
          columns={columns}
          data={filtered}
          searchKey="name"
          searchValue={search}
          rowSelection={selected}
          onRowSelectionChange={setSelected}
          getRowId={(row) => row.id}
        />
      )}

      <Dialog open={!!viewCustomer} onOpenChange={() => setViewCustomer(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t("customers.details")}</DialogTitle></DialogHeader>
          {viewCustomer && (
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <UserAvatar name={viewCustomer.name} className="size-12" />
                <div>
                  <p className="font-semibold">{viewCustomer.name}</p>
                  <StatusBadge status={viewCustomer.status} />
                </div>
              </div>
              <div className="grid gap-2 text-sm">
                <p><span className="text-muted-foreground">{t("common.email")}:</span> {viewCustomer.email}</p>
                <p><span className="text-muted-foreground">{t("common.phone")}:</span> {viewCustomer.phone}</p>
                <p><span className="text-muted-foreground">{t("customers.country")}:</span> {translateCountry(t, viewCustomer.country)}</p>
                <p><span className="text-muted-foreground">{t("customers.orders")}:</span> {viewCustomer.orders}</p>
                <p><span className="text-muted-foreground">{t("customers.revenue")}:</span> {formatCurrency(viewCustomer.revenue, locale)}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={!!editCustomer} onOpenChange={() => setEditCustomer(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t("customers.edit")}</DialogTitle></DialogHeader>
          {editCustomer && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>{t("common.name")}</Label>
                <Input value={editCustomer.name} onChange={(e) => setEditCustomer({ ...editCustomer, name: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>{t("common.email")}</Label>
                <Input value={editCustomer.email} onChange={(e) => setEditCustomer({ ...editCustomer, email: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>{t("common.status")}</Label>
                <Select value={editCustomer.status} onValueChange={(v) => setEditCustomer({ ...editCustomer, status: v as Status })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {customerStatuses.map((s) => (
                      <SelectItem key={s} value={s}>{t(`status.${s}`)}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditCustomer(null)}>{t("common.cancel")}</Button>
            <Button onClick={handleSave}>{t("common.save")}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <ConfirmDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)} title={t("customers.deleteTitle")} description={t("customers.deleteDesc")} onConfirm={handleDelete} destructive confirmLabel={t("common.delete")} />
      <ConfirmDialog open={bulkDelete} onOpenChange={setBulkDelete} title={t("customers.deleteBulkTitle")} description={t("customers.deleteBulkDesc", { n: selectedCount })} onConfirm={handleBulkDelete} destructive confirmLabel={t("customers.deleteAll")} />
    </div>
  );
}
