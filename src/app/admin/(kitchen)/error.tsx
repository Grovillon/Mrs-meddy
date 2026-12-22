"use client";

import { useRouter } from "next/navigation";
import { startTransition } from "react";

/** The admin could not be drawn: most likely what the site is made of could not be read. Visitors keep the last page there was. */
export default function KitchenError({ reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  const again = () => startTransition(() => {
    router.refresh();
    reset();
  });
  return (
    <main className="door">
      <h1 className="desk-h">Κάτι κόλλησε</h1>
      <p>
        Δεν μπόρεσα να διαβάσω όσα έχει το site. Οι πελάτες το βλέπουν όπως ήταν. Ό,τι έγραφες και δεν ανέβηκε σε περιμένει.
      </p>
      <button type="button" className="desk-btn" onClick={again}>Δοκίμασε ξανά</button>
      <p className="desk-soft">Αν γίνεται συνέχεια, δες στις ρυθμίσεις του site αν το κλειδί του Sanity ισχύει ακόμα.</p>
    </main>
  );
}
