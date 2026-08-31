"use client";

import { useMemo, useState } from "react";
import { Download, FileBarChart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/common/page-header";
import { DateRangeSelector } from "@/components/common/date-range-selector";
import { customers, products, orders } from "@/data/mock";
import { exportToCsv } from "@/lib/format";
import { toast } from "@/lib/toast";
import { useLocale } from "@/i18n/use-locale";
import { translateCategory, translateProductName } from "@/i18n/helpers";
import type { DateRangePreset } from "@/types";

export function ReportsPage() {
  const { t } = useLocale();
  const [dateRange, setDateRange] = useState<DateRangePreset>("month");

  const reports = useMemo(
    () => [
      {
        id: "revenue",
        title: t("reports.revenue"),
        description: t("reports.revenueDesc"),
        getData: () => orders.map((o) => ({ id: o.id, customer: o.customerName, total: o.total, date: o.date, status: o.status })),
        columns: [
          { key: "id" as const, label: t("orders.orderId") },
          { key: "customer" as const, label: t("orders.customer") },
          { key: "total" as const, label: t("common.total") },
          { key: "date" as const, label: t("common.date") },
          { key: "status" as const, label: t("common.status") },
        ],
      },
      {
        id: "sales",
        title: t("reports.sales"),
        description: t("reports.salesDesc"),
        getData: () => products.map((p) => ({
          name: translateProductName(t, p.name),
          category: translateCategory(t, p.category),
          sales: p.sales,
          revenue: p.sales * p.price,
          stock: p.stock,
        })),
        columns: [
          { key: "name" as const, label: t("reports.product") },
          { key: "category" as const, label: t("products.category") },
          { key: "sales" as const, label: t("products.sales") },
          { key: "revenue" as const, label: t("customers.revenue") },
          { key: "stock" as const, label: t("products.stock") },
        ],
      },
      {
        id: "customers",
        title: t("reports.customers"),
        description: t("reports.customersDesc"),
        getData: () => customers.map((c) => ({ name: c.name, email: c.email, orders: c.orders, revenue: c.revenue, status: c.status })),
        columns: [
          { key: "name" as const, label: t("common.name") },
          { key: "email" as const, label: t("common.email") },
          { key: "orders" as const, label: t("customers.orders") },
          { key: "revenue" as const, label: t("customers.revenue") },
          { key: "status" as const, label: t("common.status") },
        ],
      },
      {
        id: "products",
        title: t("reports.products"),
        description: t("reports.productsDesc"),
        getData: () => products.slice(0, 20).map((p) => ({
          name: translateProductName(t, p.name),
          price: p.price,
          stock: p.stock,
          rating: p.rating,
          sales: p.sales,
        })),
        columns: [
          { key: "name" as const, label: t("reports.product") },
          { key: "price" as const, label: t("products.price") },
          { key: "stock" as const, label: t("products.stock") },
          { key: "rating" as const, label: t("products.rating") },
          { key: "sales" as const, label: t("products.sales") },
        ],
      },
      {
        id: "orders",
        title: t("reports.orders"),
        description: t("reports.ordersDesc"),
        getData: () => orders.map((o) => ({ id: o.id, customer: o.customerName, total: o.total, status: o.status, payment: o.paymentMethod })),
        columns: [
          { key: "id" as const, label: t("orders.orderId") },
          { key: "customer" as const, label: t("orders.customer") },
          { key: "total" as const, label: t("common.total") },
          { key: "status" as const, label: t("common.status") },
          { key: "payment" as const, label: t("reports.payment") },
        ],
      },
    ],
    [t],
  );

  const handleExport = (report: (typeof reports)[number]) => {
    const data = report.getData() as Array<Record<string, string | number>>;
    exportToCsv(
      data,
      `${report.id}-report-${dateRange}`,
      report.columns.map((c) => ({ key: c.key as keyof (typeof data)[number], label: c.label })),
    );
    toast.success(t("reports.exported", { title: report.title }));
  };

  return (
    <div className="space-y-6">
      <PageHeader title={t("reports.title")} description={t("reports.description")}>
        <DateRangeSelector value={dateRange} onChange={setDateRange} />
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {reports.map((report) => (
          <Card key={report.id} className="transition-shadow hover:shadow-md">
            <CardHeader>
              <div className="flex items-start justify-between">
                <FileBarChart className="size-5 text-muted-foreground" />
              </div>
              <CardTitle className="text-base">{report.title}</CardTitle>
              <CardDescription>{report.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="mb-4 text-sm text-muted-foreground">
                {t("reports.records", { n: report.getData().length, period: t(`dates.${dateRange}`) })}
              </p>
              <Button variant="outline" size="sm" className="w-full" onClick={() => handleExport(report)}>
                <Download className="me-2 size-4" /> {t("reports.exportCsv")}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
