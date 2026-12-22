import { OilCard } from "@/components/menu/oil-card";
import { Shelf } from "@/components/menu/shelf";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { metadataFor } from "@/lib/content/page-metadata";
import { getSite } from "@/lib/content/read";
import { isOil } from "@/lib/content/site";
import { getTexts } from "@/lib/content/texts";

export const generateMetadata = metadataFor("olive-oil");

export default async function OliveOilPage() {
  const t = await getTexts();
  const { dishes } = await getSite();
  return (
    <>
      <PageHero
        eyebrow={t("bottle.eyebrow")}
        color="pink"
        title={t("bottle.title")}
        description={t("bottle.text")}
      />

      <section className="py-16 sm:py-20">
        <Container>
          <Shelf dishes={dishes.filter(isOil)} alone={OilCard} />
        </Container>
      </section>
    </>
  );
}
