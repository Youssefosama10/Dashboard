import {
  LayoutDashboard,
  BarChart3,
  Users,
  Package,
  ShoppingCart,
  Calendar,
  Kanban,
  FileText,
  Table2,
  FileBarChart,
  User,
  Settings,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  titleKey: string;
  href: string;
  icon: LucideIcon;
}

export interface NavGroup {
  labelKey?: string;
  items: NavItem[];
}

export const mainNavGroups: NavGroup[] = [
  {
    items: [
      { titleKey: "nav.dashboard", href: "/dashboard", icon: LayoutDashboard },
      { titleKey: "nav.analytics", href: "/dashboard/analytics", icon: BarChart3 },
      { titleKey: "nav.customers", href: "/dashboard/customers", icon: Users },
      { titleKey: "nav.products", href: "/dashboard/products", icon: Package },
      { titleKey: "nav.orders", href: "/dashboard/orders", icon: ShoppingCart },
      { titleKey: "nav.calendar", href: "/dashboard/calendar", icon: Calendar },
      { titleKey: "nav.kanban", href: "/dashboard/kanban", icon: Kanban },
    ],
  },
  {
    labelKey: "nav.components",
    items: [
      { titleKey: "nav.forms", href: "/dashboard/forms", icon: FileText },
      { titleKey: "nav.tables", href: "/dashboard/tables", icon: Table2 },
    ],
  },
  {
    items: [{ titleKey: "nav.reports", href: "/dashboard/reports", icon: FileBarChart }],
  },
];

export const footerNavItems: NavItem[] = [
  { titleKey: "nav.profile", href: "/dashboard/profile", icon: User },
  { titleKey: "nav.settings", href: "/dashboard/settings", icon: Settings },
];

export const allNavItems: NavItem[] = [
  ...mainNavGroups.flatMap((g) => g.items),
  ...footerNavItems,
];

export const currentUser = {
  name: "Alex Morgan",
  email: "alex.morgan@company.com",
  avatar: "",
  role: "Administrator",
};
