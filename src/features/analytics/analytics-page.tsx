"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { DollarSign, ShoppingCart, Users, Package } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { StatCard } from "@/components/common/stat-card";
import { ChartCard } from "@/components/common/chart-card";
import { DateRangeSelector } from "@/components/common/date-range-selector";
import {
  RevenueAreaChart,
  SalesBarChart,
  OrdersLineChart,
  CustomerGrowthChart,
  TrafficDonutChart,
  ProductPerformanceChart,
} from "@/components/charts/dashboard-charts";
import { dashboardStats } from "@/data/mock";
import { formatCurrency } from "@/lib/format";
import { useLocalizedAnalytics } from "@/i18n/helpers";
import { useLocale } from "@/i18n/use-locale";
import type { DateRangePreset } from "@/types";

export function AnalyticsPage() {
  const { locale, t } = useLocale();
  const [dateRange, setDateRange] = useState<DateRangePreset>("month");
  const analytics = useLocalizedAnalytics(dateRange);
  const multiplier = dateRange === "today" ? 0.1 : dateRange === "week" ? 0.3 : dateRange === "month" ? 0.7 : 1;

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <PageHeader title={t("analytics.title")} description={t("analytics.description")}>
        <DateRangeSelector value={dateRange} onChange={setDateRange} />
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title={t("analytics.revenue")} value={formatCurrency(Math.floor(dashboardStats.totalRevenue * multiplier), locale)} change={dashboardStats.revenueChange} icon={DollarSign} />
        <StatCard title={t("analytics.orders")} value={Math.floor(dashboardStats.totalOrders * multiplier)} change={dashboardStats.ordersChange} icon={ShoppingCart} />
        <StatCard title={t("analytics.customers")} value={Math.floor(dashboardStats.totalCustomers * multiplier)} change={dashboardStats.customersChange} icon={Users} />
        <StatCard title={t("analytics.productsSold")} value={Math.floor(dashboardStats.totalSales * multiplier)} change={dashboardStats.salesChange} icon={Package} />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <ChartCard title={t("analytics.revenueGrowth")} description={t("analytics.revenueGrowthDesc")}><RevenueAreaChart data={analytics.revenue} /></ChartCard>
        <ChartCard title={t("analytics.salesPerformance")} description={t("analytics.salesPerformanceDesc")}><SalesBarChart data={analytics.sales} /></ChartCard>
        <ChartCard title={t("analytics.customerGrowth")} description={t("analytics.customerGrowthDesc")}><CustomerGrowthChart data={analytics.customers} /></ChartCard>
        <ChartCard title={t("analytics.orderStats")} description={t("analytics.orderStatsDesc")}><OrdersLineChart data={analytics.orders} /></ChartCard>
        <ChartCard title={t("analytics.productPerf")} description={t("analytics.productPerfDesc")}><ProductPerformanceChart data={analytics.products} /></ChartCard>
        <ChartCard title={t("analytics.traffic")} description={t("analytics.trafficDesc")}><TrafficDonutChart data={analytics.traffic} /></ChartCard>
      </div>
    </motion.div>
  );
}
