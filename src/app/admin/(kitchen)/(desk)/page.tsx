import type { Metadata } from "next";
import { DayScreen } from "@/components/admin/day-screen";
import { mustBeIn } from "@/lib/admin/session";

export const metadata: Metadata = { title: "Φαγητά ημέρας" };

export default async function DayPage() {
  await mustBeIn("/admin");
  return <DayScreen />;
}
