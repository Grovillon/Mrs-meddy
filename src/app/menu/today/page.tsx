import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { TodaysDishes, TodaysHero } from "@/components/menu/today";
import { kitchenDay } from "@/lib/today";

/* See app/page.tsx. */
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Today's Menu",
  description: "What Mrs Meddy is cooking today: fresh, in small batches, ready to order.",
};

export default function TodaysMenuPage() {
  const today = kitchenDay();

  return (
    <>
      <TodaysHero builtOn={today} />

      <section className="py-16 sm:py-20">
        <Container>
          <TodaysDishes builtOn={today} />

          <Reveal delay={0.2} className="mt-14 flex flex-col items-center gap-4 rounded-4xl bg-white p-10 text-center soft-shadow">
            <h2 className="font-display text-2xl text-ink">
              Want to plan further ahead?
            </h2>
            <p className="max-w-md text-ink-soft">
              See the full weekly rotation and pre-order for any day this
              week.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Button href="/menu">Full Menu</Button>
              <Button href="/pre-order" variant="outline">
                Pre-order ahead
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
