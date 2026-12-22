import { Users, Clock, Repeat } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { TrayCard } from "@/components/menu/tray-card";
import { metadataFor } from "@/lib/content/page-metadata";
import { getSite } from "@/lib/content/read";
import { isTray } from "@/lib/content/site";
import { getTexts } from "@/lib/content/texts";

export const generateMetadata = metadataFor("family-trays");

const points = [
  { icon: Users, text: "trays.1" },
  { icon: Clock, text: "trays.2" },
  { icon: Repeat, text: "trays.3" },
] as const;

export default async function FamilyTraysPage() {
  const t = await getTexts();
  const trays = (await getSite()).dishes.filter(isTray);
  return (
    <>
      <PageHero
        eyebrow={t("trays.eyebrow")}
        color="green"
        title={t("trays.title")}
        description={t("trays.text")}
      >
        <Button href="/pre-order" size="lg" className="mt-2">
          {t("trays.button")}
        </Button>
      </PageHero>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            {points.map((point, i) => (
              <Reveal key={point.text} delay={i * 0.08}>
                <div className="flex items-start gap-4 rounded-3xl bg-white p-6 soft-shadow">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-pastel-green text-pastel-green-deep">
                    <point.icon size={20} />
                  </span>
                  <div>
                    <h3 className="font-display text-base text-ink">
                      {t(point.text)}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                      {t(`${point.text}.text`)}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow={t("trays.list.eyebrow")}
            eyebrowColor="green"
            title={t("trays.list.title")}
            description={t("trays.list.text")}
          />

          {trays.length === 0 && <p className="pt-12 text-ink-soft">{t("menu.empty")}</p>}

          <div className="mt-12 grid grid-cols-1 gap-3 min-[20em]:grid-cols-2 sm:gap-6">
            {trays.map((tray, i) => (
              <Reveal key={tray.slug} delay={i * 0.1}>
                <TrayCard tray={tray} order={t("trays.order")} rest={t("trays.order.rest")} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
