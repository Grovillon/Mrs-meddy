import { CalendarClock, Truck, ClipboardList } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { getTexts } from "@/lib/content/texts";

const steps = [
  { icon: ClipboardList, text: "plan.1" },
  { icon: CalendarClock, text: "plan.2" },
  { icon: Truck, text: "plan.3" },
] as const;

export async function PreorderTeaser() {
  const t = await getTexts();
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="grid items-center gap-12 rounded-4xl bg-pastel-blue/60 px-6 py-14 sm:px-12 sm:py-16 lg:grid-cols-2 lg:px-16">
          <div className="flex flex-col items-start gap-6">
            <SectionHeading
              eyebrow={t("plan.eyebrow")}
              eyebrowColor="blue"
              title={t("plan.title")}
              description={t("plan.text")}
            />
            <Reveal delay={0.15}>
              <Button href="/pre-order" size="lg">
                {t("plan.button")}
              </Button>
            </Reveal>
          </div>

          <div className="flex flex-col gap-4">
            {steps.map((step, i) => (
              <Reveal key={step.text} delay={i * 0.1}>
                <div className="flex items-start gap-4 rounded-2xl bg-white/80 p-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-pastel-blue-deep soft-shadow">
                    <step.icon size={20} />
                  </span>
                  <div>
                    <h3 className="font-display text-base text-ink">
                      {t(step.text)}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                      {t(`${step.text}.text`)}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
