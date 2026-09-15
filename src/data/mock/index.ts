import type {
  DashboardStats,
  ChartDataPoint,
  Transaction,
  Activity,
  CalendarEvent,
  KanbanTask,
  SearchResult,
  TableUser,
  UserProfile,
  Message,
} from "@/types";
import { customers } from "./customers";
import { products } from "./products";
import { orders } from "./orders";
import { allNavItems } from "@/config/navigation";

export const dashboardStats: DashboardStats = {
  totalRevenue: 284750,
  totalOrders: 1847,
  totalCustomers: 2843,
  totalProducts: 156,
  totalSales: 4521,
  websiteVisitors: 48293,
  revenueChange: 12.5,
  ordersChange: 8.3,
  customersChange: 15.2,
  productsChange: 3.1,
  salesChange: 9.7,
  visitorsChange: -2.4,
};

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const revenueChartData: ChartDataPoint[] = months.map((name, i) => ({
  name,
  revenue: Math.floor(15000 + Math.sin(i * 0.8) * 8000 + i * 1200),
  previous: Math.floor(12000 + Math.sin(i * 0.6) * 6000 + i * 1000),
}));

export const salesChartData: ChartDataPoint[] = months.map((name, i) => ({
  name,
  sales: Math.floor(200 + Math.sin(i * 0.5) * 80 + i * 15),
  returns: Math.floor(10 + Math.sin(i * 0.3) * 5),
}));

export const ordersChartData: ChartDataPoint[] = months.map((name, i) => ({
  name,
  orders: Math.floor(100 + Math.sin(i * 0.7) * 40 + i * 8),
}));

export const customerGrowthData: ChartDataPoint[] = months.map((name, i) => ({
  name,
  customers: Math.floor(150 + i * 25 + Math.sin(i) * 20),
  churn: Math.floor(5 + Math.sin(i * 0.4) * 3),
}));

export const trafficSourcesData: ChartDataPoint[] = [
  { name: "Organic Search", value: 42 },
  { name: "Direct", value: 28 },
  { name: "Social Media", value: 18 },
  { name: "Referral", value: 8 },
  { name: "Email", value: 4 },
];

export const productPerformanceData: ChartDataPoint[] = products.slice(0, 8).map((p) => ({
  name: p.name.split(" ").slice(0, 2).join(" "),
  sales: p.sales,
  revenue: p.sales * p.price,
}));

export const transactions: Transaction[] = Array.from({ length: 10 }, (_, i) => ({
  id: `txn-${String(i + 1).padStart(3, "0")}`,
  description: [
    "Payment from Acme Corp", "Refund - Order #4521", "Subscription renewal",
    "Payment from TechStart", "Vendor payout", "Payment from Global Inc",
    "Stripe transfer", "Payment from Design Co", "Monthly subscription",
    "Payment from Media Group",
  ][i],
  amount: Math.floor(Math.random() * 5000) + 100,
  type: i % 4 === 1 ? "debit" : "credit",
  date: new Date(2025, 7, 28 - i, 14 - i).toISOString(),
  status: i === 2 ? "pending" : "completed",
}));

export const activities: Activity[] = [
  { id: "1", user: "Sarah Chen", action: "created order", target: "ORD-10452", timestamp: new Date(Date.now() - 300000).toISOString() },
  { id: "2", user: "Mike Johnson", action: "updated product", target: "Wireless Pro Headphones", timestamp: new Date(Date.now() - 900000).toISOString() },
  { id: "3", user: "Emma Wilson", action: "added customer", target: "David Park", timestamp: new Date(Date.now() - 1800000).toISOString() },
  { id: "4", user: "Youssef Osama", action: "exported report", target: "Revenue Q3", timestamp: new Date(Date.now() - 3600000).toISOString() },
  { id: "5", user: "Lisa Brown", action: "shipped order", target: "ORD-10448", timestamp: new Date(Date.now() - 7200000).toISOString() },
  { id: "6", user: "Tom Davis", action: "updated settings", target: "Notifications", timestamp: new Date(Date.now() - 14400000).toISOString() },
];

export const calendarEvents: CalendarEvent[] = [
  { id: "evt-1", title: "Team Standup", start: "2025-08-31T09:00:00", end: "2025-08-31T09:30:00", category: "Meeting", description: "Daily team sync" },
  { id: "evt-2", title: "Product Review", start: "2025-08-31T14:00:00", end: "2025-08-31T15:30:00", category: "Work", description: "Q3 product roadmap review" },
  { id: "evt-3", title: "Gym", start: "2025-09-01T07:00:00", end: "2025-09-01T08:00:00", category: "Personal", description: "Morning workout session" },
  { id: "evt-4", title: "Client Call", start: "2025-09-02T11:00:00", end: "2025-09-02T12:00:00", category: "Meeting", description: "Acme Corp quarterly review" },
  { id: "evt-5", title: "Design Sprint", start: "2025-09-03T09:00:00", end: "2025-09-05T17:00:00", category: "Work", description: "Dashboard redesign sprint", allDay: false },
  { id: "evt-6", title: "Company Offsite", start: "2025-09-10", end: "2025-09-12", category: "Event", description: "Annual team offsite", allDay: true },
];

export const kanbanTasks: KanbanTask[] = [
  { id: "task-1", title: "Update landing page copy", description: "Revise hero section and feature descriptions", priority: "high", labels: ["Marketing", "Content"], dueDate: "2025-09-05", assignee: "Sarah Chen", column: "todo" },
  { id: "task-2", title: "Fix checkout bug", description: "Payment form validation failing on mobile", priority: "urgent", labels: ["Bug", "Frontend"], dueDate: "2025-09-01", assignee: "Mike Johnson", column: "in_progress" },
  { id: "task-3", title: "Design new dashboard widgets", description: "Create mockups for analytics widgets", priority: "medium", labels: ["Design"], dueDate: "2025-09-08", assignee: "Emma Wilson", column: "in_progress" },
  { id: "task-4", title: "API documentation update", description: "Document new endpoints for v2 API", priority: "low", labels: ["Docs"], dueDate: "2025-09-15", assignee: "Tom Davis", column: "review" },
  { id: "task-5", title: "Setup CI/CD pipeline", description: "Configure automated deployment", priority: "high", labels: ["DevOps"], dueDate: "2025-08-30", assignee: "Alex Morgan", column: "done" },
  { id: "task-6", title: "Customer feedback analysis", description: "Analyze Q3 customer survey results", priority: "medium", labels: ["Research"], dueDate: "2025-09-10", assignee: "Lisa Brown", column: "todo" },
  { id: "task-7", title: "Security audit", description: "Review authentication flow", priority: "high", labels: ["Security"], dueDate: "2025-09-03", assignee: "Mike Johnson", column: "review" },
  { id: "task-8", title: "Onboard new team member", description: "Prepare onboarding materials", priority: "medium", labels: ["HR"], dueDate: "2025-09-06", assignee: "Sarah Chen", column: "done" },
];

export { customers, getTopCustomers } from "./customers";
export { products, getBestSellingProducts, getLowStockProducts } from "./products";
export { orders, getRecentOrders, getOrdersByStatus } from "./orders";
export { initialNotifications } from "./notifications";

export const messages: Message[] = [
  { id: "m1", sender: "Sarah Chen", preview: "Can you review the Q3 analytics report?", timestamp: new Date(Date.now() - 3600000).toISOString(), unread: true },
  { id: "m2", sender: "Mike Johnson", preview: "The checkout bug fix is ready for review", timestamp: new Date(Date.now() - 7200000).toISOString(), unread: true },
  { id: "m3", sender: "Emma Wilson", preview: "New dashboard mockups are uploaded", timestamp: new Date(Date.now() - 86400000).toISOString(), unread: false },
];

export const userProfile: UserProfile = {
  id: "user-1",
  name: "Youssef Osama",
  email: "youssef.osama@gmail.com",
  phone: "+1 (555) 123-4567",
  bio: "Product manager and dashboard enthusiast. Building tools that help teams work smarter.",
  role: "Administrator",
  location: "San Francisco, CA",
  social: {
    twitter: "@alexmorgan",
    linkedin: "alexmorgan",
    github: "alexmorgan",
    website: "alexmorgan.dev",
  },
};

export const tableUsers: TableUser[] = Array.from({ length: 100 }, (_, i) => ({
  id: `user-${i + 1}`,
  name: customers[i % customers.length].name,
  email: customers[i % customers.length].email,
  age: 22 + (i % 50),
  status: (["active", "inactive", "pending"] as const)[i % 3],
  revenue: Math.floor(Math.random() * 10000) + 500,
  joinedAt: new Date(2022 + (i % 3), i % 12, (i % 28) + 1).toISOString(),
}));

export function buildSearchIndex(): SearchResult[] {
  const results: SearchResult[] = [];

  customers.slice(0, 20).forEach((c) => {
    results.push({
      id: c.id,
      title: c.name,
      subtitle: c.email,
      type: "customer",
      href: "/dashboard/customers",
    });
  });

  products.slice(0, 20).forEach((p) => {
    results.push({
      id: p.id,
      title: p.name,
      subtitle: p.category,
      type: "product",
      href: "/dashboard/products",
    });
  });

  orders.slice(0, 20).forEach((o) => {
    results.push({
      id: o.id,
      title: o.id,
      subtitle: o.customerName,
      type: "order",
      href: "/dashboard/orders",
    });
  });

  allNavItems.forEach((item) => {
    results.push({
      id: item.href,
      title: item.titleKey,
      subtitle: "Page",
      type: "page",
      href: item.href,
    });
  });

  return results;
}

export const searchIndex = buildSearchIndex();

export function getAnalyticsData(preset: "today" | "week" | "month" | "year") {
  const multiplier = preset === "today" ? 0.1 : preset === "week" ? 0.3 : preset === "month" ? 0.7 : 1;
  return {
    revenue: revenueChartData.map((d) => ({ ...d, revenue: Math.floor(Number(d.revenue) * multiplier) })),
    sales: salesChartData.map((d) => ({ ...d, sales: Math.floor(Number(d.sales) * multiplier) })),
    orders: ordersChartData.map((d) => ({ ...d, orders: Math.floor(Number(d.orders) * multiplier) })),
    customers: customerGrowthData.map((d) => ({ ...d, customers: Math.floor(Number(d.customers) * multiplier) })),
    traffic: trafficSourcesData,
    products: productPerformanceData.map((d) => ({ ...d, sales: Math.floor(Number(d.sales) * multiplier) })),
  };
}

export function getUpcomingEvents(limit = 5): CalendarEvent[] {
  const now = new Date();
  return calendarEvents
    .filter((e) => new Date(e.start) >= now)
    .sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime())
    .slice(0, limit);
}
