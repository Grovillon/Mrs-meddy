import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { getTexts } from "@/lib/content/texts";
import { categories } from "@/lib/data/categories";

const colorClasses = {
  blue: "bg-pastel-blue",
  pink: "bg-pastel-pink",
  green: "bg-pastel-green",
  yellow: "bg-pastel-yellow",
};

export async function Categories() {
  const t = await getTexts();
  return (
    <section className="bg-white py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow={t("categories.eyebrow")}
          eyebrowColor="blue"
          title={t("categories.title")}
          description={t("categories.text")}
        />

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {categories.map((cat, i) => (
            <Reveal key={cat.slug} delay={(i % 4) * 0.06}>
              <Link
                href={cat.href ?? `/menu?category=${cat.slug}`}
                className={`focus-ring group relative flex h-full min-h-32 flex-col justify-end overflow-hidden rounded-3xl p-5 transition-transform hover:-translate-y-1 sm:min-h-36 ${colorClasses[cat.color]}`}
              >
                <ArrowUpRight
                  size={20}
                  className="absolute right-5 top-5 text-ink/50 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-ink"
                />
                <div>
                  <h3 className="font-display text-lg text-ink sm:text-xl">
                    {t(`category.${cat.slug}`)}
                  </h3>
                  <p className="mt-1 text-xs leading-snug text-ink-soft sm:text-sm">
                    {t(`category.${cat.slug}.text`)}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
