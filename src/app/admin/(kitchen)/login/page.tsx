import type { Metadata } from "next";
import Image from "next/image";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/login-form";
import { hasPassword, loggedIn } from "@/lib/admin/session";

export const metadata: Metadata = { title: "Είσοδος" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ to?: string }> }) {
  if (await loggedIn()) redirect("/admin");
  const { to } = await searchParams;
  return (
    <main className="door">
      <Image src="/mascot/mrs-meddy.png" alt="" width={104} height={104} priority />
      <h1 className="desk-h">Ποιος χτυπάει;</h1>
      {hasPassword() ? (
        <LoginForm to={typeof to === "string" ? to : ""} />
      ) : (
        <p>
          Η πόρτα δεν έχει κλειδί ακόμα. Βάλε έναν κωδικό με τουλάχιστον 10 χαρακτήρες στις ρυθμίσεις του site, με το
          όνομα <b>ADMIN_PASSWORD</b>, και ξεκίνησέ το από την αρχή.
        </p>
      )}
    </main>
  );
}
