"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Legend,
} from "recharts";
import { useChartTheme } from "@/hooks/use-chart-theme";
import { useT } from "@/i18n/use-locale";
import type { ChartDataPoint } from "@/types";

interface ChartContainerProps {
  data: ChartDataPoint[];
  height?: number;
}

export function RevenueAreaChart({ data, height = 300 }: ChartContainerProps) {
  const theme = useChartTheme();
  const t = useT();
  if (!theme.mounted) return <div style={{ height }} className="animate-pulse rounded-lg bg-muted" />;

  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data}>
        <defs>
          <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={theme.colors[0]} stopOpacity={0.3} />
            <stop offset="100%" stopColor={theme.colors[0]} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke={theme.grid} />
        <XAxis dataKey="name" stroke={theme.axis} fontSize={12} tickLine={false} axisLine={false} />
        <YAxis stroke={theme.axis} fontSize={12} tickLine={false} axisLine={false} />
        <Tooltip
          contentStyle={{
            backgroundColor: theme.tooltip.background,
            border: `1px solid ${theme.tooltip.border}`,
            borderRadius: "8px",
            color: theme.tooltip.text,
          }}
        />
        <Area type="monotone" dataKey="revenue" name={t("charts.revenue")} stroke={theme.colors[0]} fill="url(#revenueGrad)" strokeWidth={2} />
        <Area type="monotone" dataKey="previous" name={t("charts.previous")} stroke={theme.colors[1]} fill="none" strokeWidth={1} strokeDasharray="4 4" />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function SalesBarChart({ data, height = 300 }: ChartContainerProps) {
  const theme = useChartTheme();
  const t = useT();
  if (!theme.mounted) return <div style={{ height }} className="animate-pulse rounded-lg bg-muted" />;

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke={theme.grid} />
        <XAxis dataKey="name" stroke={theme.axis} fontSize={12} tickLine={false} axisLine={false} />
        <YAxis stroke={theme.axis} fontSize={12} tickLine={false} axisLine={false} />
        <Tooltip contentStyle={{ backgroundColor: theme.tooltip.background, border: `1px solid ${theme.tooltip.border}`, borderRadius: "8px", color: theme.tooltip.text }} />
        <Legend />
        <Bar dataKey="sales" name={t("charts.sales")} fill={theme.colors[0]} radius={[4, 4, 0, 0]} />
        <Bar dataKey="returns" name={t("charts.returns")} fill={theme.colors[3]} radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function OrdersLineChart({ data, height = 300 }: ChartContainerProps) {
  const theme = useChartTheme();
  const t = useT();
  if (!theme.mounted) return <div style={{ height }} className="animate-pulse rounded-lg bg-muted" />;

  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke={theme.grid} />
        <XAxis dataKey="name" stroke={theme.axis} fontSize={12} tickLine={false} axisLine={false} />
        <YAxis stroke={theme.axis} fontSize={12} tickLine={false} axisLine={false} />
        <Tooltip contentStyle={{ backgroundColor: theme.tooltip.background, border: `1px solid ${theme.tooltip.border}`, borderRadius: "8px", color: theme.tooltip.text }} />
        <Line type="monotone" dataKey="orders" name={t("charts.orders")} stroke={theme.colors[0]} strokeWidth={2} dot={{ fill: theme.colors[0], r: 4 }} />
      </LineChart>
    </ResponsiveContainer>
  );
}

export function CustomerGrowthChart({ data, height = 300 }: ChartContainerProps) {
  const theme = useChartTheme();
  const t = useT();
  if (!theme.mounted) return <div style={{ height }} className="animate-pulse rounded-lg bg-muted" />;

  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke={theme.grid} />
        <XAxis dataKey="name" stroke={theme.axis} fontSize={12} tickLine={false} axisLine={false} />
        <YAxis stroke={theme.axis} fontSize={12} tickLine={false} axisLine={false} />
        <Tooltip contentStyle={{ backgroundColor: theme.tooltip.background, border: `1px solid ${theme.tooltip.border}`, borderRadius: "8px", color: theme.tooltip.text }} />
        <Legend />
        <Line type="monotone" dataKey="customers" name={t("charts.customers")} stroke={theme.colors[1]} strokeWidth={2} />
        <Line type="monotone" dataKey="churn" name={t("charts.churn")} stroke={theme.colors[3]} strokeWidth={2} />
      </LineChart>
    </ResponsiveContainer>
  );
}

export function TrafficDonutChart({ data, height = 300 }: { data: ChartDataPoint[]; height?: number }) {
  const theme = useChartTheme();
  if (!theme.mounted) return <div style={{ height }} className="animate-pulse rounded-lg bg-muted" />;

  return (
    <ResponsiveContainer width="100%" height={height}>
      <PieChart>
        <Pie data={data} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={2} dataKey="value" nameKey="name" label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}>
          {data.map((_, i) => (
            <Cell key={i} fill={theme.colors[i % theme.colors.length]} />
          ))}
        </Pie>
        <Tooltip contentStyle={{ backgroundColor: theme.tooltip.background, border: `1px solid ${theme.tooltip.border}`, borderRadius: "8px", color: theme.tooltip.text }} />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function ProductPerformanceChart({ data, height = 300 }: ChartContainerProps) {
  const theme = useChartTheme();
  const t = useT();
  if (!theme.mounted) return <div style={{ height }} className="animate-pulse rounded-lg bg-muted" />;

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} layout="vertical">
        <CartesianGrid strokeDasharray="3 3" stroke={theme.grid} />
        <XAxis type="number" stroke={theme.axis} fontSize={12} tickLine={false} axisLine={false} />
        <YAxis type="category" dataKey="name" stroke={theme.axis} fontSize={12} tickLine={false} axisLine={false} width={120} />
        <Tooltip contentStyle={{ backgroundColor: theme.tooltip.background, border: `1px solid ${theme.tooltip.border}`, borderRadius: "8px", color: theme.tooltip.text }} />
        <Bar dataKey="sales" name={t("charts.sales")} fill={theme.colors[0]} radius={[0, 4, 4, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
