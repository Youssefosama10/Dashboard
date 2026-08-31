import { AnalyticsPage } from "@/features/analytics/analytics-page";
import { generateNavMetadata, withLocale } from "@/i18n/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  return generateNavMetadata(params, "analytics");
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  await withLocale(params);
  return <AnalyticsPage />;
}
