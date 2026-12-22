import { WeekTable } from "@/components/menu/week-table";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { getTexts } from "@/lib/content/texts";

export async function WeeklyMenuSection({ today }: { today: string }) {
  const t = await getTexts();
  return (
    <section className="bg-white py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow={t("week.eyebrow")}
          eyebrowColor="pink"
          title={t("week.title")}
          description={t("week.text")}
        />
        <WeekTable builtOn={today} />
      </Container>
    </section>
  );
}
