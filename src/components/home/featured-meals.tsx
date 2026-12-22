import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { TodaysDishes } from "@/components/menu/today";

export function FeaturedMeals({ today }: { today: string }) {
  return (
    <section id="menu" className="py-20 sm:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Today's table"
            title="Which one could you smell from the bus stop?"
            description="No shortcuts, no reheating from frozen. Every dish is cooked fresh, in small batches, exactly like it would be at a family table."
          />
          <div className="hidden sm:block">
            <Button href="/menu" variant="outline">
              See full menu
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
