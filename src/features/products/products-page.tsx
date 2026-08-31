"use client";

import { useMemo, useState } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal, Plus, Trash2, Pencil, Package, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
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
import { Textarea } from "@/components/ui/textarea";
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
import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { EmptyState } from "@/components/common/empty-state";
import { ProductThumbnail } from "@/components/common/product-thumbnail";
import { DataTable } from "@/components/data-table/data-table";
import { DataTableColumnHeader } from "@/components/data-table/data-table-column-header";
import { products as initialProducts } from "@/data/mock/products";
import { DEFAULT_PRODUCT_IMAGE, getProductImage } from "@/lib/product-images";
import { formatCurrency } from "@/lib/format";
import { toast } from "@/lib/toast";
import { useLocale } from "@/i18n/use-locale";
import { translateCategory, translateProductDescription, translateProductName, resolveCanonical } from "@/i18n/helpers";
import type { Product, ProductStatus } from "@/types";

const categories = ["Electronics", "Accessories", "Office", "Audio", "Computing", "Smart Home", "Gaming", "Storage", "Peripherals", "Mobile"];
const productStatuses: ProductStatus[] = ["active", "draft", "archived"];

export function ProductsPage() {
  const { locale, t } = useLocale();
  const [data, setData] = useState<Product[]>(initialProducts);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [selected, setSelected] = useState<Record<string, boolean>>({});
  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [sourceProduct, setSourceProduct] = useState<Product | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return data.filter((p) => {
      const q = search.toLowerCase();
      const translated = translateProductName(t, p.name).toLowerCase();
      const matchSearch = !search || p.name.toLowerCase().includes(q) || translated.includes(q);
      const matchCat = categoryFilter === "all" || p.category === categoryFilter;
      return matchSearch && matchCat;
    });
  }, [data, search, categoryFilter, t]);

  const columns: ColumnDef<Product>[] = useMemo(
    () => [
      {
        id: "select",
        header: ({ table }) => (
          <Checkbox checked={table.getIsAllPageRowsSelected()} onCheckedChange={(v) => table.toggleAllPageRowsSelected(!!v)} aria-label={t("common.selectAll")} />
        ),
        cell: ({ row }) => (
          <Checkbox checked={row.getIsSelected()} onCheckedChange={(v) => row.toggleSelected(!!v)} aria-label={t("common.selectRow")} />
        ),
      },
      {
        accessorKey: "image",
        header: t("products.image"),
        cell: ({ row }) => (
          <ProductThumbnail src={row.original.image} alt={translateProductName(t, row.original.name)} />
        ),
      },
      {
        accessorKey: "name",
        header: ({ column }) => <DataTableColumnHeader column={column} title={t("products.productName")} />,
        cell: ({ row }) => (
          <div className="flex items-center gap-2">
            <span className="font-medium">{translateProductName(t, row.original.name)}</span>
            {row.original.stock < 10 && (
              <Badge variant="outline" className="gap-1 text-amber-600 border-amber-500/30">
                <AlertTriangle className="size-3" /> {t("products.low")}
              </Badge>
            )}
          </div>
        ),
      },
      {
        accessorKey: "category",
        header: t("products.category"),
        cell: ({ row }) => translateCategory(t, row.original.category),
      },
      {
        accessorKey: "price",
        header: ({ column }) => <DataTableColumnHeader column={column} title={t("products.price")} />,
        cell: ({ row }) => formatCurrency(row.original.price, locale),
      },
      {
        accessorKey: "stock",
        header: ({ column }) => <DataTableColumnHeader column={column} title={t("products.stock")} />,
        cell: ({ row }) => (
          <span className={row.original.stock < 10 ? "text-amber-600 font-medium" : ""}>{row.original.stock}</span>
        ),
      },
      { accessorKey: "rating", header: t("products.rating") },
      {
        accessorKey: "sales",
        header: ({ column }) => <DataTableColumnHeader column={column} title={t("products.sales")} />,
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
              <DropdownMenuItem onClick={() => {
                setSourceProduct(row.original);
                setEditProduct({
                  ...row.original,
                  name: translateProductName(t, row.original.name),
                  description: translateProductDescription(t, row.original.name, row.original.description),
                });
                setIsNew(false);
              }}>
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

  const openNew = () => {
    setSourceProduct(null);
    setEditProduct({
      id: `prod-${Date.now()}`,
      name: "",
      category: categories[0],
      price: 0,
      stock: 0,
      rating: 0,
      sales: 0,
      status: "draft",
      image: DEFAULT_PRODUCT_IMAGE,
      description: "",
    });
    setIsNew(true);
  };

  const handleSave = () => {
    if (!editProduct || !editProduct.name) {
      toast.error(t("products.nameRequired"));
      return;
    }
    const saved: Product = sourceProduct
      ? {
          ...editProduct,
          name: resolveCanonical(
            editProduct.name,
            sourceProduct.name,
            translateProductName(t, sourceProduct.name),
          ),
          description: resolveCanonical(
            editProduct.description ?? "",
            sourceProduct.description ?? "",
            translateProductDescription(t, sourceProduct.name, sourceProduct.description),
          ),
        }
      : editProduct;
    if (isNew) {
      setData((prev) => [saved, ...prev]);
      toast.success(t("products.created"));
    } else {
      setData((prev) => prev.map((p) => (p.id === saved.id ? saved : p)));
      toast.success(t("products.updated"));
    }
    setEditProduct(null);
    setSourceProduct(null);
  };

  const handleDelete = () => {
    if (deleteId) {
      setData((prev) => prev.filter((p) => p.id !== deleteId));
      toast.success(t("products.deleted"));
      setDeleteId(null);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader title={t("products.title")} description={t("products.description")}>
        <Button onClick={openNew}><Plus className="me-2 size-4" /> {t("products.add")}</Button>
      </PageHeader>

      <div className="flex flex-col gap-4 sm:flex-row">
        <SearchInput value={search} onChange={setSearch} placeholder={t("products.search")} className="sm:max-w-xs" />
        <Select value={categoryFilter} onValueChange={(v) => setCategoryFilter(v ?? "all")}>
          <SelectTrigger className="w-[160px]"><SelectValue placeholder={t("products.category")} /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("products.allCategories")}</SelectItem>
            {categories.map((c) => <SelectItem key={c} value={c}>{translateCategory(t, c)}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={Package} title={t("products.emptyTitle")} description={t("products.emptyDesc")} action={{ label: t("products.add"), onClick: openNew }} />
      ) : (
        <DataTable columns={columns} data={filtered} rowSelection={selected} onRowSelectionChange={setSelected} getRowId={(row) => row.id} />
      )}

      <Dialog open={!!editProduct} onOpenChange={() => { setEditProduct(null); setSourceProduct(null); }}>
        <DialogContent className="max-w-md">
          <DialogHeader><DialogTitle>{isNew ? t("products.add") : t("products.edit")}</DialogTitle></DialogHeader>
          {editProduct && (
            <div className="space-y-4">
              <div className="space-y-2"><Label>{t("common.name")} *</Label><Input value={editProduct.name} onChange={(e) => setEditProduct({ ...editProduct, name: e.target.value })} /></div>
              <div className="space-y-2">
                <Label>{t("products.category")}</Label>
                <Select
                  value={editProduct.category}
                  onValueChange={(v) => {
                    const category = v ?? editProduct.category;
                    setEditProduct({
                      ...editProduct,
                      category,
                      image: getProductImage(category),
                    });
                  }}
                >
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>{categories.map((c) => <SelectItem key={c} value={c}>{translateCategory(t, c)}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2"><Label>{t("products.price")}</Label><Input type="number" value={editProduct.price} onChange={(e) => setEditProduct({ ...editProduct, price: Number(e.target.value) })} /></div>
                <div className="space-y-2"><Label>{t("products.stock")}</Label><Input type="number" value={editProduct.stock} onChange={(e) => setEditProduct({ ...editProduct, stock: Number(e.target.value) })} /></div>
              </div>
              <div className="space-y-2">
                <Label>{t("common.status")}</Label>
                <Select value={editProduct.status} onValueChange={(v) => setEditProduct({ ...editProduct, status: v as ProductStatus })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {productStatuses.map((s) => (
                      <SelectItem key={s} value={s}>{t(`status.${s}`)}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>{t("products.imageUrl")}</Label>
                <div className="flex items-center gap-3">
                  <ProductThumbnail src={editProduct.image} alt={editProduct.name || t("products.productName")} size={48} />
                  <Input
                    value={editProduct.image}
                    onChange={(e) => setEditProduct({ ...editProduct, image: e.target.value })}
                    className="flex-1"
                  />
                </div>
              </div>
              <div className="space-y-2"><Label>{t("products.descriptionLabel")}</Label><Textarea value={editProduct.description ?? ""} onChange={(e) => setEditProduct({ ...editProduct, description: e.target.value })} /></div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditProduct(null)}>{t("common.cancel")}</Button>
            <Button onClick={handleSave}>{isNew ? t("common.create") : t("common.save")}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <ConfirmDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)} title={t("products.deleteTitle")} description={t("products.deleteDesc")} onConfirm={handleDelete} destructive />
    </div>
  );
}
