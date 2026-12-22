import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { PreOrderForm } from "@/components/preorder/preorder-form";
import { metadataFor } from "@/lib/content/page-metadata";
import { getTexts } from "@/lib/content/texts";

export const generateMetadata = metadataFor("pre-order");

export default async function PreOrderPage() {
  const t = await getTexts();
  return (
    <>
      <PageHero
        eyebrow={t("pre-order.eyebrow")}
        color="blue"
        title={t("pre-order.title")}
        description={t("pre-order.text")}
      />

      <section className="py-16 sm:py-20">
        <Container>
          <PreOrderForm />
        </Container>
      </section>
    </>
  );
}
