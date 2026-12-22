import type { Metadata } from "next";
import { DishesScreen } from "@/components/admin/dishes-screen";
import { mustBeIn } from "@/lib/admin/session";

export const metadata: Metadata = { title: "Όλα τα φαγητά" };

export default async function DishesPage({ searchParams }: { searchParams: Promise<{ dish?: string }> }) {
  const { dish } = await searchParams;
  await mustBeIn(typeof dish === "string" ? `/admin/dishes?dish=${encodeURIComponent(dish)}` : "/admin/dishes");
  return <DishesScreen />;
}
