import {
  Sparkles,
  BookOpenText,
  CookingPot,
  Users2,
  Salad,
  CakeSlice,
  Wheat,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { getTexts } from "@/lib/content/texts";

const reasons = [
  { icon: Sparkles, text: "why.1", color: "yellow" },
  { icon: BookOpenText, text: "why.2", color: "pink" },
  { icon: CookingPot, text: "why.3", color: "blue" },
  { icon: Users2, text: "why.4", color: "green" },
  { icon: Salad, text: "why.5", color: "green" },
  { icon: CakeSlice, text: "why.6", color: "yellow" },
  { icon: Wheat, text: "why.7", color: "pink" },
] as const;

const colorClasses = {
  blue: "bg-pastel-blue text-pastel-blue-deep",
  pink: "bg-pastel-pink text-pastel-pink-deep",
  green: "bg-pastel-green text-pastel-green-deep",
  yellow: "bg-pastel-yellow text-pastel-yellow-deep",
};

/** A short list, not a wall of cards: the heading on one side, the seven reasons on the other. */
export async function WhyMrsMeddy() {
  const t = await getTexts();
  const given = reasons.filter((reason) => t.has(reason.text));
  if (given.length === 0) return null;
  return (
    <section className="py-12 sm:py-16" aria-labelledby="why-title">
      <Container className="grid grid-cols-1 gap-7 lg:grid-cols-[19rem_1fr] lg:items-center lg:gap-16 xl:grid-cols-[21rem_1fr] xl:gap-20">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-pastel-green-deep">
            {t("why.eyebrow")}
          </span>
          <h2 id="why-title" className="mt-2.5 font-display text-balance text-2xl leading-[1.15] text-ink sm:text-3xl">
            {t("why.title")}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-ink-soft sm:text-base">
            {t("why.text")}
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          {/* With two columns the first takes four, so that the odd one out is at the very end. */}
          <ul className="grid gap-x-10 gap-y-3.5 sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-4 sm:gap-y-5">
            {given.map((reason) => (
              <li key={reason.text} className="flex items-start gap-3">
                <span
                  className={`flex size-8 shrink-0 items-center justify-center rounded-full ${colorClasses[reason.color]}`}
                >
                  <reason.icon size={16} aria-hidden="true" />
                </span>
                <p className="text-sm leading-snug text-ink-soft">
                  <strong className="font-display text-base font-normal text-ink">{t(reason.text)}.</strong>{" "}
                  {t(`${reason.text}.text`)}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
