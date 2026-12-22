import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { Mascot } from "@/components/mascot/mascot";
import { metadataFor } from "@/lib/content/page-metadata";
import { getTexts } from "@/lib/content/texts";

export const generateMetadata = metadataFor("about");

const milestones = ["story.how.1", "story.how.2", "story.how.3"] as const;

export default async function AboutPage() {
  const t = await getTexts();
  return (
    <>
      <PageHero
        eyebrow={t("story.eyebrow")}
        color="pink"
        title={t("story.title")}
        description={t("story.text")}
      />

      <section className="py-20 sm:py-28">
        <Container className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col gap-6">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-pastel-green-deep">
                {t("story.start.eyebrow")}
              </span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-display text-balance text-3xl leading-[1.1] text-ink sm:text-4xl">
                {t("story.start.title")}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-balance text-base leading-relaxed text-ink-soft sm:text-lg">
                {t("story.start.1")}
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="text-balance text-base leading-relaxed text-ink-soft sm:text-lg">
                {t("story.start.2")}
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-balance text-base leading-relaxed text-ink-soft sm:text-lg">
                {t("story.start.3")}
              </p>
            </Reveal>
          </div>

          <Reveal className="flex justify-center">
            <Mascot size={440} interactive={false} priority={false} />
          </Reveal>
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow={t("story.how.eyebrow")}
            eyebrowColor="blue"
            title={t("story.how.title")}
            align="center"
            className="mx-auto items-center text-center"
          />

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {milestones.map((m, i) => (
              <Reveal key={m} delay={i * 0.1}>
                <div className="flex h-full flex-col gap-3 rounded-3xl bg-cream p-8">
                  <span className="font-display text-lg text-pastel-pink-deep">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-xl text-ink">{t(m)}</h3>
                  <p className="text-sm leading-relaxed text-ink-soft">
                    {t(`${m}.text`)}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container className="flex flex-col items-center gap-6 rounded-4xl bg-ink px-6 py-16 text-center sm:px-12">
          <Reveal>
            <h2 className="font-display text-balance text-3xl leading-[1.1] text-cream sm:text-4xl">
              {t("story.end.title")}
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-xl text-balance text-cream/70">
              {t("story.end.text")}
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="flex flex-wrap justify-center gap-3">
              <Button href="/menu/today" variant="secondary" size="lg">
                {t("story.end.menu")}
              </Button>
              <Button href="/pre-order" size="lg" className="bg-cream text-ink hover:bg-cream/90">
                {t("story.end.order")}
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
