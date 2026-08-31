"use client";

import { useMemo, useState } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { Download, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/common/page-header";
import { StatusBadge } from "@/components/common/status-badge";
import { DataTable } from "@/components/data-table/data-table";
import { DataTableColumnHeader } from "@/components/data-table/data-table-column-header";
import { tableUsers } from "@/data/mock";
import { exportToCsv, formatCurrency, formatDate } from "@/lib/format";
import { toast } from "@/lib/toast";
import { useLocale } from "@/i18n/use-locale";
import type { TableUser } from "@/types";

export function TablesPage() {
  const { locale, t } = useLocale();
  const [selected, setSelected] = useState<Record<string, boolean>>({});
  const [ageFilter, setAgeFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [revenueFilter, setRevenueFilter] = useState("");

  const baseColumns: ColumnDef<TableUser>[] = useMemo(
    () => [
      { accessorKey: "name", header: ({ column }) => <DataTableColumnHeader column={column} title={t("common.name")} /> },
      { accessorKey: "email", header: t("common.email") },
      { accessorKey: "age", header: ({ column }) => <DataTableColumnHeader column={column} title={t("tables.age")} /> },
      { accessorKey: "status", header: t("common.status"), cell: ({ row }) => <StatusBadge status={row.original.status} /> },
      { accessorKey: "revenue", header: ({ column }) => <DataTableColumnHeader column={column} title={t("tables.revenue")} />, cell: ({ row }) => formatCurrency(row.original.revenue, locale) },
      { accessorKey: "joinedAt", header: t("tables.joined"), cell: ({ row }) => formatDate(row.original.joinedAt, locale) },
    ],
    [t, locale],
  );

  const filteredData = useMemo(() => {
    return tableUsers.filter((u) => {
      if (ageFilter && u.age <= Number(ageFilter)) return false;
      if (statusFilter !== "all" && u.status !== statusFilter) return false;
      if (revenueFilter && u.revenue <= Number(revenueFilter)) return false;
      return true;
    });
  }, [ageFilter, statusFilter, revenueFilter]);

  const selectableColumns: ColumnDef<TableUser>[] = useMemo(
    () => [
      {
        id: "select",
        header: ({ table }) => <Checkbox checked={table.getIsAllPageRowsSelected()} onCheckedChange={(v) => table.toggleAllPageRowsSelected(!!v)} aria-label={t("common.selectAll")} />,
        cell: ({ row }) => <Checkbox checked={row.getIsSelected()} onCheckedChange={(v) => row.toggleSelected(!!v)} aria-label={t("common.selectRow")} />,
      },
      ...baseColumns,
    ],
    [baseColumns, t],
  );

  const selectedCount = Object.values(selected).filter(Boolean).length;

  const handleExport = () => {
    exportToCsv(filteredData, "table-export", [
      { key: "name", label: t("common.name") },
      { key: "email", label: t("common.email") },
      { key: "age", label: t("tables.age") },
      { key: "status", label: t("common.status") },
      { key: "revenue", label: t("tables.revenue") },
      { key: "joinedAt", label: t("tables.joined") },
    ]);
    toast.success(t("tables.exported"));
  };

  return (
    <div className="space-y-6">
      <PageHeader title={t("tables.title")} description={t("tables.description")} />

      <Tabs defaultValue="basic">
        <TabsList>
          <TabsTrigger value="basic">{t("tables.basic")}</TabsTrigger>
          <TabsTrigger value="filterable">{t("tables.filterable")}</TabsTrigger>
          <TabsTrigger value="selectable">{t("tables.selectable")}</TabsTrigger>
        </TabsList>

        <TabsContent value="basic" className="mt-4">
          <DataTable columns={baseColumns} data={tableUsers} pageSize={10} />
        </TabsContent>

        <TabsContent value="filterable" className="mt-4 space-y-4">
          <div className="flex flex-wrap gap-4 rounded-lg border p-4">
            <div className="space-y-1">
              <Label className="text-xs">{t("tables.ageGt")}</Label>
              <Input type="number" placeholder="55" value={ageFilter} onChange={(e) => setAgeFilter(e.target.value)} className="w-24" />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">{t("common.status")}</Label>
              <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v ?? "all")}>
                <SelectTrigger className="w-32"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t("common.all")}</SelectItem>
                  <SelectItem value="active">{t("status.active")}</SelectItem>
                  <SelectItem value="inactive">{t("status.inactive")}</SelectItem>
                  <SelectItem value="pending">{t("status.pending")}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1">
              <Label className="text-xs">{t("tables.revenueGt")}</Label>
              <Input type="number" placeholder="1000" value={revenueFilter} onChange={(e) => setRevenueFilter(e.target.value)} className="w-28" />
            </div>
          </div>
          <DataTable columns={baseColumns} data={filteredData} emptyMessage={t("tables.noMatch")} />
        </TabsContent>

        <TabsContent value="selectable" className="mt-4 space-y-4">
          <div className="flex gap-2">
            {selectedCount > 0 && (
              <Button variant="destructive" size="sm" onClick={() => { setSelected({}); toast.success(t("tables.rowsRemoved", { n: selectedCount })); }}>
                <Trash2 className="me-2 size-4" /> {t("tables.deleteN", { n: selectedCount })}
              </Button>
            )}
            <Button variant="outline" size="sm" onClick={handleExport}>
              <Download className="me-2 size-4" /> {t("tables.exportCsv")}
            </Button>
          </div>
          <DataTable columns={selectableColumns} data={tableUsers} rowSelection={selected} onRowSelectionChange={setSelected} stickyHeader pageSize={10} getRowId={(row) => row.id} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
