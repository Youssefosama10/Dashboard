import type { Customer } from "@/types";

const firstNames = [
  "Emma", "Liam", "Olivia", "Noah", "Ava", "Ethan", "Sophia", "Mason",
  "Isabella", "William", "Mia", "James", "Charlotte", "Benjamin", "Amelia",
  "Lucas", "Harper", "Henry", "Evelyn", "Alexander", "Abigail", "Michael",
  "Emily", "Daniel", "Elizabeth", "Matthew", "Sofia", "Joseph", "Avery",
  "David", "Ella", "Jackson", "Scarlett", "Sebastian", "Grace", "Jack",
  "Chloe", "Owen", "Victoria", "Samuel", "Riley", "John", "Aria", "Wyatt",
  "Lily", "Carter", "Aurora", "Jayden", "Zoey", "Luke",
];

const lastNames = [
  "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis",
  "Rodriguez", "Martinez", "Hernandez", "Lopez", "Gonzalez", "Wilson",
  "Anderson", "Thomas", "Taylor", "Moore", "Jackson", "Martin", "Lee",
  "Perez", "Thompson", "White", "Harris", "Sanchez", "Clark", "Ramirez",
  "Lewis", "Robinson", "Walker", "Young", "Allen", "King", "Wright",
  "Scott", "Torres", "Nguyen", "Hill", "Flores", "Green", "Adams",
  "Nelson", "Baker", "Hall", "Rivera", "Campbell", "Mitchell", "Carter",
  "Roberts", "Chen",
];

const countries = [
  "United States", "United Kingdom", "Canada", "Germany", "France",
  "Australia", "Japan", "Brazil", "India", "Netherlands", "Sweden",
  "Singapore", "Spain", "Italy", "Mexico",
];

const statuses: Customer["status"][] = ["active", "inactive", "pending", "blocked"];

function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

export const customers: Customer[] = Array.from({ length: 55 }, (_, i) => {
  const first = firstNames[i % firstNames.length];
  const last = lastNames[i % lastNames.length];
  const name = `${first} ${last}`;
  const email = `${first.toLowerCase()}.${last.toLowerCase()}${i > 49 ? i : ""}@email.com`;
  const orders = Math.floor(seededRandom(i * 7) * 50) + 1;
  const revenue = Math.floor(seededRandom(i * 13) * 15000) + 500;

  return {
    id: `cust-${String(i + 1).padStart(3, "0")}`,
    name,
    email,
    phone: `+1 (${200 + (i % 800)}) ${100 + (i % 900)}-${String(1000 + i).slice(-4)}`,
    country: countries[i % countries.length],
    orders,
    revenue,
    status: statuses[i % statuses.length],
    joinedAt: new Date(2023, i % 12, (i % 28) + 1).toISOString(),
  };
});

export function getTopCustomers(limit = 5): Customer[] {
  return [...customers]
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, limit);
}
