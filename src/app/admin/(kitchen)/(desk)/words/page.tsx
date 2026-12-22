import type { Metadata } from "next";
import { WordsScreen } from "@/components/admin/words-screen";
import { mustBeIn } from "@/lib/admin/session";

export const metadata: Metadata = { title: "Κείμενα" };

export default async function WordsPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const { page } = await searchParams;
  await mustBeIn(typeof page === "string" ? `/admin/words?page=${encodeURIComponent(page)}` : "/admin/words");
  return <WordsScreen />;
}
