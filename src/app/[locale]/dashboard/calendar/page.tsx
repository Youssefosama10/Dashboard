import { CalendarPage } from "@/features/calendar/calendar-page";
import { generateNavMetadata, withLocale } from "@/i18n/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  return generateNavMetadata(params, "calendar");
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  await withLocale(params);
  return <CalendarPage />;
}
