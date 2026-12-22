import { SiteShell } from "@/components/layout/site-shell";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Mascot } from "@/components/mascot/mascot";
import { getTexts } from "@/lib/content/texts";

/** An address that leads nowhere is outside (site), so it brings the header and the footer itself. */
export default async function NotFound() {
  const t = await getTexts();
  return (
    <SiteShell>
      <section className="py-24 sm:py-32">
        <Container className="flex flex-col items-center gap-6 text-center">
          <div className="flex w-full justify-center">
            <Mascot size={260} interactive={false} priority={false} />
          </div>
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-pastel-pink-deep">
            404
          </span>
          <h1 className="font-display text-balance text-3xl text-ink sm:text-4xl">
            {t("lost.title")}
          </h1>
          <p className="max-w-md text-ink-soft">{t("lost.text")}</p>
          <Button href="/">{t("lost.button")}</Button>
        </Container>
      </section>
    </SiteShell>
  );
}
