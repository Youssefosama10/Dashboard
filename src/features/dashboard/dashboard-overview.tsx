"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  DollarSign,
  ShoppingCart,
  Users,
  Package,
  TrendingUp,
  Eye,
  Download,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/common/page-header";
import { StatCard } from "@/components/common/stat-card";
import { ChartCard } from "@/components/common/chart-card";
import { DateRangeSelector } from "@/components/common/date-range-selector";
import { StatusBadge } from "@/components/common/status-badge";
import { UserAvatar } from "@/components/common/user-avatar";
import { DashboardSkeleton } from "@/components/common/loading-skeleton";
import {
  RevenueAreaChart,
  SalesBarChart,
  OrdersLineChart,
  CustomerGrowthChart,
  TrafficDonutChart,
} from "@/components/charts/dashboard-charts";
import {
  dashboardStats,
  activities,
  getTopCustomers,
  getBestSellingProducts,
  transactions,
  getUpcomingEvents,
  getRecentOrders,
} from "@/data/mock";
import { formatCurrency, formatDate, formatRelativeTime } from "@/lib/format";
import type { DateRangePreset } from "@/types";
import { toast } from "@/lib/toast";
import { useLocale } from "@/i18n/use-locale";
import {
  lookup,
  translateActivityAction,
  translateActivityTarget,
  translateCategory,
  translateEventTitle,
  translateProductName,
  useLocalizedAnalytics,
} from "@/i18n/helpers";

export function DashboardOverview() {
  const { locale, t } = useLocale();
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState<DateRangePreset>("month");
  const analytics = useLocalizedAnalytics(dateRange);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <DashboardSkeleton />;

  const stats = dashboardStats;
  const recentOrders = getRecentOrders(5);
  const topCustomers = getTopCustomers(5);
  const bestProducts = getBestSellingProducts(5);
  const upcomingEvents = getUpcomingEvents(5);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <PageHeader
        title={t("dashboard.title")}
        description={t("dashboard.description")}
      >
        <DateRangeSelector value={dateRange} onChange={setDateRange} />
        <Button onClick={() => toast.success(t("dashboard.exportSuccess"))}>
          <Download className="me-2 size-4" />
          {t("common.export")}
        </Button>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard title={t("dashboard.totalRevenue")} value={formatCurrency(stats.totalRevenue, locale)} change={stats.revenueChange} icon={DollarSign} />
        <StatCard title={t("dashboard.totalOrders")} value={stats.totalOrders} change={stats.ordersChange} icon={ShoppingCart} />
        <StatCard title={t("dashboard.totalCustomers")} value={stats.totalCustomers} change={stats.customersChange} icon={Users} />
        <StatCard title={t("dashboard.totalProducts")} value={stats.totalProducts} change={stats.productsChange} icon={Package} />
        <StatCard title={t("dashboard.totalSales")} value={stats.totalSales} change={stats.salesChange} icon={TrendingUp} />
        <StatCard title={t("dashboard.websiteVisitors")} value={stats.websiteVisitors} change={stats.visitorsChange} icon={Eye} />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <ChartCard title={t("dashboard.revenueAnalytics")} description={t("dashboard.revenueAnalyticsDesc")}>
          <RevenueAreaChart data={analytics.revenue} />
        </ChartCard>
        <ChartCard title={t("dashboard.salesOverview")} description={t("dashboard.salesOverviewDesc")}>
          <SalesBarChart data={analytics.sales} />
        </ChartCard>
        <ChartCard title={t("dashboard.ordersOverview")} description={t("dashboard.ordersOverviewDesc")}>
          <OrdersLineChart data={analytics.orders} />
        </ChartCard>
        <ChartCard title={t("dashboard.customerGrowth")} description={t("dashboard.customerGrowthDesc")}>
          <CustomerGrowthChart data={analytics.customers} />
        </ChartCard>
      </div>

      <ChartCard title={t("dashboard.trafficSources")} description={t("dashboard.trafficSourcesDesc")}>
        <TrafficDonutChart data={analytics.traffic} />
      </ChartCard>

      <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
        <Card>
          <CardHeader><CardTitle className="text-base">{t("dashboard.recentOrders")}</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">{order.id}</p>
                  <p className="text-xs text-muted-foreground">{order.customerName}</p>
                </div>
                <div className="text-end">
                  <p className="text-sm font-medium">{formatCurrency(order.total, locale)}</p>
                  <StatusBadge status={order.status} />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">{t("dashboard.recentActivity")}</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {activities.map((a) => (
              <div key={a.id} className="space-y-1">
                <p className="text-sm">
                  <span className="font-medium">{a.user}</span>{" "}
                  <span className="text-muted-foreground">{translateActivityAction(t, a.action)}</span>{" "}
                  <span className="font-medium">{translateActivityTarget(t, a.target)}</span>
                </p>
                <p className="text-xs text-muted-foreground">{formatRelativeTime(a.timestamp, locale)}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">{t("dashboard.topCustomers")}</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {topCustomers.map((c) => (
              <div key={c.id} className="flex items-center gap-3">
                <UserAvatar name={c.name} />
                <div className="flex-1">
                  <p className="text-sm font-medium">{c.name}</p>
                  <p className="text-xs text-muted-foreground">{t("dashboard.ordersCount", { n: c.orders })}</p>
                </div>
                <p className="text-sm font-medium">{formatCurrency(c.revenue, locale)}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">{t("dashboard.bestSelling")}</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {bestProducts.map((p) => (
              <div key={p.id} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">{translateProductName(t, p.name)}</p>
                  <p className="text-xs text-muted-foreground">{translateCategory(t, p.category)}</p>
                </div>
                <p className="text-sm font-medium">{t("dashboard.sold", { n: p.sales })}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">{t("dashboard.latestTransactions")}</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {transactions.slice(0, 5).map((txn) => (
              <div key={txn.id} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">{lookup(t, `dashboard.tx.${txn.description}`, txn.description)}</p>
                  <p className="text-xs text-muted-foreground">{formatDate(txn.date, locale)}</p>
                </div>
                <p className={`text-sm font-medium ${txn.type === "credit" ? "text-emerald-500" : "text-red-500"}`}>
                  {txn.type === "credit" ? "+" : "-"}{formatCurrency(txn.amount, locale)}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">{t("dashboard.upcomingEvents")}</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {upcomingEvents.length > 0 ? upcomingEvents.map((e) => (
              <div key={e.id} className="space-y-1">
                <p className="text-sm font-medium">{translateEventTitle(t, e.id, e.title)}</p>
                <p className="text-xs text-muted-foreground">
                  {formatDate(e.start, locale)} · {lookup(t, `calendar.categories.${e.category}`, e.category)}
                </p>
              </div>
            )) : (
              <p className="text-sm text-muted-foreground">{t("dashboard.noEvents")}</p>
            )}
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
}
