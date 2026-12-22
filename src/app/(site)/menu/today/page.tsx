import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { TodaysDishes, TodaysHero } from "@/components/menu/today";
import { metadataFor } from "@/lib/content/page-metadata";
import { getTexts } from "@/lib/content/texts";
import { kitchenDate } from "@/lib/days";

/* See (site)/page.tsx. */
export const revalidate = 3600;

export const generateMetadata = metadataFor("today");

export default async function TodaysMenuPage() {
  const t = await getTexts();
  const today = kitchenDate();

  return (
    <>
      <TodaysHero builtOn={today} />

      <section className="py-16 sm:py-20">
        <Container>
          <TodaysDishes builtOn={today} />

          <Reveal delay={0.2} className="mt-14 flex flex-col items-center gap-4 rounded-4xl bg-white p-10 text-center soft-shadow">
            <h2 className="font-display text-2xl text-ink">
              {t("today.ahead")}
            </h2>
            <p className="max-w-md text-ink-soft">
              {t("today.ahead.text")}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Button href="/menu">{t("today.ahead.menu")}</Button>
              <Button href="/pre-order" variant="outline">
                {t("today.ahead.order")}
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
