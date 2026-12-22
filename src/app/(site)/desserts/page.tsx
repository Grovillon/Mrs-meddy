import { Shelf } from "@/components/menu/shelf";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { metadataFor } from "@/lib/content/page-metadata";
import { getSite } from "@/lib/content/read";
import { under } from "@/lib/content/site";
import { getTexts } from "@/lib/content/texts";

export const generateMetadata = metadataFor("desserts");

export default async function DessertsPage() {
  const t = await getTexts();
  const { dishes } = await getSite();
  return (
    <>
      <PageHero
        eyebrow={t("desserts.eyebrow")}
        color="yellow"
        title={t("desserts.title")}
        description={t("desserts.text")}
      />

      <section className="py-16 sm:py-20">
        <Container>
          <Shelf dishes={dishes.filter(under("desserts"))} />
        </Container>
      </section>
    </>
  );
}
