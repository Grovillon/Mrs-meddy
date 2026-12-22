import { Desk, Leave } from "@/components/admin/desk";
import { loggedIn } from "@/lib/admin/session";
import { getContent, readFresh } from "@/lib/content/read";
import { firstTexts } from "@/lib/data/texts";
import { kitchenDate } from "@/lib/days";

export default async function DeskLayout({ children }: { children: React.ReactNode }) {
  if (!(await loggedIn())) return children; /* the page itself sends them to the door: it knows where to come back to */
  readFresh();
  return (
    <Desk given={await getContent()} builtOn={kitchenDate()} texts={firstTexts}>
      <main className="desk-screen">
        {children}
        <Leave end />
      </main>
    </Desk>
  );
}
