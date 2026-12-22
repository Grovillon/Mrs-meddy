import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { TodaysDishes } from "@/components/menu/today";
import { getTexts } from "@/lib/content/texts";

export async function FeaturedMeals({ today }: { today: string }) {
  const t = await getTexts();
  return (
    <section id="menu" className="py-20 sm:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow={t("table.eyebrow")}
            title={t("table.title")}
            description={t("table.text")}
          />
          <div className="hidden sm:block">
            <Button href="/menu" variant="outline">
              {t("today.all")}
            </Button>
          </div>
        </div>

        <div className="mt-12">
          <TodaysDishes builtOn={today} />
        </div>
      </Container>
    </section>
  );
}
