import type { Metadata } from "next";
import { DishForm, NewDishForm } from "@/components/admin/dish-form";
import { mustBeIn } from "@/lib/admin/session";
import { getContent, readFresh } from "@/lib/content/read";

type Props = { params: Promise<{ slug: string }> };

/** /admin/dishes/new is the form for a new one: no dish may be called that. */
const isNew = (slug: string) => slug === "new";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  await mustBeIn(`/admin/dishes/${slug}`);
  readFresh();
  const dish = (await getContent()).dishes.find((one) => one.slug === slug);
  return { title: isNew(slug) ? "Νέο φαγητό" : (dish?.name ?? "Δεν υπάρχει") };
}

export default async function DishPage({ params }: Props) {
  const { slug } = await params;
  await mustBeIn(`/admin/dishes/${slug}`);
  return isNew(slug) ? <NewDishForm /> : <DishForm slug={slug} />;
}
