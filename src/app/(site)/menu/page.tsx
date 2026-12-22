import { Suspense } from "react";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { MenuGrid } from "@/components/menu/menu-grid";
import { metadataFor } from "@/lib/content/page-metadata";
import { getTexts } from "@/lib/content/texts";

export const generateMetadata = metadataFor("menu");

export default async function MenuPage() {
  const t = await getTexts();
  return (
    <>
      <PageHero
        eyebrow={t("menu.eyebrow")}
        color="blue"
        title={t("menu.title")}
        description={t("menu.text")}
      />

      <section className="py-16 sm:py-20">
        <Container>
          <Suspense fallback={<div className="h-96" />}>
            <MenuGrid />
          </Suspense>
        </Container>
      </section>
    </>
  );
}
