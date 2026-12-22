import type { Metadata } from "next";
import { Users, Clock, Repeat } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { DishLink } from "@/components/dish-window/dish-window";
import { DishPlate } from "@/components/ui/dish-plate";
import { familyTrays } from "@/lib/data/family-trays";
import { formatPrice } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Family Trays",
  description:
    "Order whole trays of Mrs Meddy's signature dishes, sized to feed the whole family. No cooking, no washing up.",
};

const points = [
  {
    icon: Users,
    title: "Sized for the table",
    description: "Every tray feeds 4–6 people generously, not just enough.",
  },
  {
    icon: Clock,
    title: "24 hours notice",
    description: "Order a day ahead so we can cook it properly, not rush it.",
  },
  {
    icon: Repeat,
    title: "Set it weekly",
    description: "Many families order the same tray every Sunday, on repeat.",
  },
];

export default function FamilyTraysPage() {
  return (
    <>
      <PageHero
        eyebrow="For the whole table"
        color="green"
        title="One tray, the whole family fed"
        description="Sunday lunch shouldn't take all morning. Order a full tray of our signature dishes and let everyone leave the table full."
      >
        <Button href="/pre-order" size="lg" className="mt-2">
          Pre-order a family tray
        </Button>
      </PageHero>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            {points.map((point, i) => (
              <Reveal key={point.title} delay={i * 0.08}>
                <div className="flex items-start gap-4 rounded-3xl bg-white p-6 soft-shadow">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-pastel-green text-pastel-green-deep">
                    <point.icon size={20} />
                  </span>
                  <div>
                    <h3 className="font-display text-base text-ink">
                      {point.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                      {point.description}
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
            eyebrow="The trays"
            eyebrowColor="green"
            title="Choose your family's Sunday"
            description="Each tray is cooked to order in one dish, exactly the way it would be made for family, just sized for more chairs."
          />

          <div className="mt-12 grid grid-cols-1 gap-3 min-[20em]:grid-cols-2 sm:gap-6">
            {familyTrays.map((tray, i) => (
              <Reveal key={tray.slug} delay={i * 0.1}>
                {/* It goes by its own width: two to a row on a phone, and beside its picture only where there is room. */}
                <article className="@container relative h-full overflow-hidden rounded-3xl bg-cream soft-shadow">
                  <div className="flex h-full flex-col @min-[28rem]:flex-row">
                    <DishPlate
                      slug={tray.slug}
                      color={tray.color}
                      className="aspect-[4/3] w-full @min-[28rem]:aspect-auto @min-[28rem]:w-52 @min-[32rem]:w-56"
                    />
                    <div className="flex min-w-0 flex-1 flex-col gap-2 break-words p-3.5 @min-[12.5rem]:gap-3 @min-[12.5rem]:p-7">
                      <div className="flex flex-col gap-1 @min-[12.5rem]:flex-row @min-[12.5rem]:items-start @min-[12.5rem]:justify-between @min-[12.5rem]:gap-3">
                        <h3 className="font-display text-[1.05rem] leading-tight text-ink @min-[12.5rem]:text-xl">
                          <DishLink slug={tray.slug} whole>{tray.name}</DishLink>
                        </h3>
                        <span className="whitespace-nowrap font-display text-lg text-ink">
                          {formatPrice(tray.price)}
                        </span>
                      </div>
                      <span className="flex items-center gap-1.5 text-[0.8rem] text-ink-soft @min-[12.5rem]:text-sm">
                        <Users size={14} />
                        {tray.serves}
                      </span>
                      <p className="flex-1 text-[0.8rem] leading-snug text-ink-soft @min-[12.5rem]:text-sm @min-[12.5rem]:leading-relaxed">
                        {tray.description}
                      </p>
                      <div className="relative z-10 mt-2 w-fit">
                        <Button href="/pre-order" variant="outline" className="h-11 px-4 text-sm @min-[12.5rem]:h-12 @min-[12.5rem]:px-6 @min-[12.5rem]:text-[0.95rem]">
                          <span>Pre-order<span className="hidden @min-[15.5rem]:inline"> this tray</span></span>
                        </Button>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
