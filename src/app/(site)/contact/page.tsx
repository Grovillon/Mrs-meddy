import { Mail, Phone, Clock } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { ContactForm } from "@/components/contact/contact-form";
import { MapPlaceholder } from "@/components/contact/map-placeholder";
import { metadataFor } from "@/lib/content/page-metadata";
import { getContent } from "@/lib/content/read";
import { getTexts } from "@/lib/content/texts";
import { address, times } from "@/lib/place";

export const generateMetadata = metadataFor("contact");

export default async function ContactPage() {
  const t = await getTexts();
  const { place } = await getContent();
  const open = place.hours.some(times);
  return (
    <>
      <PageHero
        eyebrow={t("contact.eyebrow")}
        color="pink"
        title={t("contact.title")}
        description={t("contact.text")}
      />

      <section className="py-16 sm:py-20">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div className="flex flex-col gap-8">
            {address(place) && (
              <Reveal>
                <MapPlaceholder />
              </Reveal>
            )}

            {(place.phone || place.email || open) && <Reveal delay={0.08} className="flex flex-col gap-4 rounded-3xl bg-white p-7 soft-shadow">
              {place.phone && (
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-pastel-blue text-pastel-blue-deep">
                    <Phone size={18} />
                  </span>
                  <a href={`tel:${place.phone}`} className="focus-ring text-ink hover:text-ink-soft">
                    {place.phone}
                  </a>
                </div>
              )}
              {place.email && (
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-pastel-pink text-pastel-pink-deep">
                    <Mail size={18} />
                  </span>
                  <a href={`mailto:${place.email}`} className="focus-ring text-ink hover:text-ink-soft">
                    {place.email}
                  </a>
                </div>
              )}
              {open && (
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-pastel-green text-pastel-green-deep">
                    <Clock size={18} />
                  </span>
                  <ul className="flex flex-1 flex-col gap-1 text-sm text-ink-soft">
                    {place.hours.map((h) => (
                      <li key={h.day} className="flex justify-between gap-6">
                        <span>{h.day}</span>
                        <span>{times(h) ?? t("footer.closed")}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </Reveal>}
          </div>

          <Reveal delay={0.05}>
            <ContactForm />
          </Reveal>
        </Container>
      </section>
    </>
  );
}
