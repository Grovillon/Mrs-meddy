import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { FaqAccordion } from "@/components/faq/faq-accordion";
import { metadataFor } from "@/lib/content/page-metadata";
import { getTexts } from "@/lib/content/texts";
import { faqItems } from "@/lib/data/faq";

export const generateMetadata = metadataFor("faq");

export default async function FaqPage() {
  const t = await getTexts();
  const items = faqItems.filter(([question]) => t.has(question)).map(([question, answer]) => ({ id: question, question: t(question), answer: t(answer) }));
  return (
    <>
      <PageHero
        eyebrow={t("faq.eyebrow")}
        color="blue"
        title={t("faq.title")}
        description={t("faq.text")}
      />

      <section className="py-16 sm:py-20">
        <Container className="mx-auto max-w-3xl">
          <FaqAccordion items={items} />

          <Reveal
            delay={0.1}
            className="mt-12 flex flex-col items-center gap-4 rounded-4xl bg-pastel-pink/50 p-10 text-center"
          >
            <h2 className="font-display text-2xl text-ink">
              {t("faq.more")}
            </h2>
            <p className="max-w-md text-ink-soft">
              {t("faq.more.text")}
            </p>
            <Button href="/contact">{t("faq.more.button")}</Button>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
