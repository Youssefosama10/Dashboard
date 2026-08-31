export type Status = "active" | "inactive" | "pending" | "blocked";

export type OrderStatus =
  | "pending"
  | "processing"
  | "shipped"
  | "completed"
  | "cancelled";

export type ProductStatus = "active" | "draft" | "archived";

export type PaymentMethod =
  | "credit_card"
  | "paypal"
  | "bank_transfer"
  | "apple_pay";

export type Priority = "low" | "medium" | "high" | "urgent";

export type KanbanColumn = "todo" | "in_progress" | "review" | "done";

export type DateRangePreset = "today" | "week" | "month" | "year";

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  country: string;
  avatar?: string;
  orders: number;
  revenue: number;
  status: Status;
  joinedAt: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  rating: number;
  sales: number;
  status: ProductStatus;
  image: string;
  description?: string;
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  date: string;
  total: number;
  paymentMethod: PaymentMethod;
  status: OrderStatus;
  items: number;
}

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: "credit" | "debit";
  date: string;
  status: "completed" | "pending" | "failed";
}

export interface Activity {
  id: string;
  user: string;
  action: string;
  target: string;
  timestamp: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  start: string;
  end: string;
  category: string;
  description?: string;
  allDay?: boolean;
}

export interface KanbanTask {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  labels: string[];
  dueDate: string;
  assignee: string;
  column: KanbanColumn;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "order" | "customer" | "stock" | "message" | "system";
  read: boolean;
  timestamp: string;
}

export interface SearchResult {
  id: string;
  title: string;
  subtitle: string;
  type: "customer" | "product" | "order" | "page";
  href: string;
}

export interface DashboardStats {
  totalRevenue: number;
  totalOrders: number;
  totalCustomers: number;
  totalProducts: number;
  totalSales: number;
  websiteVisitors: number;
  revenueChange: number;
  ordersChange: number;
  customersChange: number;
  productsChange: number;
  salesChange: number;
  visitorsChange: number;
}

export interface ChartDataPoint {
  name: string;
  value?: number;
  [key: string]: string | number | undefined;
}

export interface TableUser {
  id: string;
  name: string;
  email: string;
  age: number;
  status: Status;
  revenue: number;
  joinedAt: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  bio: string;
  role: string;
  location: string;
  avatar?: string;
  social: {
    twitter?: string;
    linkedin?: string;
    github?: string;
    website?: string;
  };
}

export interface Message {
  id: string;
  sender: string;
  preview: string;
  timestamp: string;
  unread: boolean;
}
