import type { Order, OrderStatus, PaymentMethod } from "@/types";
import { customers } from "./customers";

const paymentMethods: PaymentMethod[] = [
  "credit_card", "paypal", "bank_transfer", "apple_pay",
];

const statuses: OrderStatus[] = [
  "pending", "processing", "shipped", "completed", "cancelled",
];

function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

export const orders: Order[] = Array.from({ length: 85 }, (_, i) => {
  const customer = customers[i % customers.length];
  const date = new Date(2025, 7 - (i % 8), 28 - (i % 28), 10 + (i % 12), i % 60);
  const items = Math.floor(seededRandom(i * 5) * 5) + 1;
  const total = Math.floor(seededRandom(i * 19) * 800) + 50;

  return {
    id: `ORD-${String(10000 + i).slice(1)}`,
    customerId: customer.id,
    customerName: customer.name,
    date: date.toISOString(),
    total,
    paymentMethod: paymentMethods[i % paymentMethods.length],
    status: statuses[i % statuses.length],
    items,
  };
});

export function getRecentOrders(limit = 5): Order[] {
  return [...orders]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, limit);
}

export function getOrdersByStatus(status: OrderStatus): Order[] {
  return orders.filter((o) => o.status === status);
}
