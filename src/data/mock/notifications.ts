import type { Notification } from "@/types";

export const initialNotifications: Notification[] = [
  { id: "n1", title: "New order received", message: "Order ORD-10452 from Acme Corp for $1,249", type: "order", read: false, timestamp: new Date(Date.now() - 300000).toISOString() },
  { id: "n2", title: "New customer signup", message: "David Park created an account", type: "customer", read: false, timestamp: new Date(Date.now() - 1800000).toISOString() },
  { id: "n3", title: "Low stock alert", message: "Wireless Pro Headphones has only 5 units left", type: "stock", read: false, timestamp: new Date(Date.now() - 3600000).toISOString() },
  { id: "n4", title: "New message", message: "Sarah Chen sent you a message about the Q3 report", type: "message", read: true, timestamp: new Date(Date.now() - 7200000).toISOString() },
  { id: "n5", title: "System update", message: "Dashboard v2.1.0 has been deployed successfully", type: "system", read: true, timestamp: new Date(Date.now() - 86400000).toISOString() },
  { id: "n6", title: "New order received", message: "Order ORD-10451 from TechStart for $589", type: "order", read: true, timestamp: new Date(Date.now() - 172800000).toISOString() },
];
