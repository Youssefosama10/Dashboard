import { DashboardOverview } from "@/features/dashboard/dashboard-overview";
import { generateNavMetadata, withLocale } from "@/i18n/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  return generateNavMetadata(
    params,
    "dashboard",
    "Overview of business performance and key metrics",
  );
}

export default async function DashboardPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  await withLocale(params);
  return <DashboardOverview />;
}
