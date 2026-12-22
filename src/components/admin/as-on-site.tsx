"use client";

import { useMemo } from "react";
import { CartProvider } from "@/lib/cart-context";
import { siteContent } from "@/lib/content/site";
import { SiteContext } from "@/lib/content/site-context";
import { cn } from "@/lib/utils";
import { useDesk } from "./desk";

/** Shows parts of the site as visitors will see them: the same cards, the same letters. Nothing in here can be pressed. */
export function AsOnSite({ className, children }: { className?: string; children: React.ReactNode }) {
  const { content, texts, today } = useDesk();
  const site = useMemo(() => ({ ...siteContent(content, today), texts }), [content, texts, today]);
  return (
    <SiteContext value={site}>
      <CartProvider>
        <div lang="en" inert className={cn("as-on-site", className)}>{children}</div>
      </CartProvider>
    </SiteContext>
  );
}
