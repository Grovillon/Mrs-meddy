import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Home from "@/app/(site)/page";
import About from "@/app/(site)/about/page";
import Contact from "@/app/(site)/contact/page";
import Desserts from "@/app/(site)/desserts/page";
import Faq from "@/app/(site)/faq/page";
import FamilyTrays from "@/app/(site)/family-trays/page";
import Menu from "@/app/(site)/menu/page";
import Today from "@/app/(site)/menu/today/page";
import OliveOil from "@/app/(site)/olive-oil/page";
import PreOrder from "@/app/(site)/pre-order/page";
import { EditMode } from "@/components/admin/edit-mode";
import { Chrome } from "@/components/layout/chrome";
import { Providers } from "@/components/providers";
import { loggedIn } from "@/lib/admin/session";
import { getContent, getSite, readFresh } from "@/lib/content/read";
import { allTexts, drawToEdit } from "@/lib/content/texts";

export const metadata: Metadata = { robots: { index: false, follow: false } };

const pages: Record<string, () => React.ReactNode | Promise<React.ReactNode>> = {
  "": Home,
  about: About,
  contact: Contact,
  desserts: Desserts,
  faq: Faq,
  "family-trays": FamilyTrays,
  menu: Menu,
  "menu/today": Today,
  "olive-oil": OliveOil,
  "pre-order": PreOrder,
};

/** A page of the site as it opens inside the admin: the very same page, only that every phrase on it can be pressed. */
export default async function SiteToEdit({ params }: { params: Promise<{ path?: string[] }> }) {
  if (!(await loggedIn())) {
    return (
      <p lang="el" className="edit-out">
        Πέρασε καιρός και η πόρτα έκλεισε. <a href="/admin/login?to=/admin/words" target="_top">Μπες ξανά</a>, ό,τι έγραψες σε περιμένει.
      </p>
    );
  }
  const Page = pages[((await params).path ?? []).join("/")];
  if (!Page) notFound();
  drawToEdit();
  readFresh();
  const [{ place }, site, texts] = await Promise.all([getContent(), getSite(), allTexts()]);
  return (
    <Providers site={site} texts={texts}>
      <EditMode place={place}>
        <Chrome>
          <Page />
        </Chrome>
      </EditMode>
    </Providers>
  );
}
