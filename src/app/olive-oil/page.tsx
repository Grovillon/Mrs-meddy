import type { Metadata } from "next";
import { OilCard } from "@/components/menu/oil-card";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Olive Oil",
  description:
    "Take a bottle home: the same extra virgin olive oil Mrs Meddy's kitchen cooks with.",
};

export default function OliveOilPage() {
  return (
    <>
      <PageHero
        eyebrow="Olive oil"
        color="pink"
        title="A little of Greece, for your own kitchen"
        description="The same oil we cook with, so the flavour doesn't stop at our door."
      />

      <section className="py-16 sm:py-20">
        <Container>
          <Reveal>
            <OilCard />
          </Reveal>
        </Container>
      </section>
    </>
  );
}
