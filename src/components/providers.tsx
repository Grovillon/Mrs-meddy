"use client";

import { MotionConfig } from "framer-motion";
import { DishWindowProvider } from "@/components/dish-window/dish-window";
import { CartProvider } from "@/lib/cart-context";
import type { SiteContent } from "@/lib/content/site";
import { SiteContext, type SiteValue } from "@/lib/content/site-context";
import { useMemo } from "react";

export function Providers({ site, texts, children }: { site: SiteContent; texts: SiteValue["texts"]; children: React.ReactNode }) {
  const value = useMemo(() => ({ ...site, texts }), [site, texts]);
  return (
    <MotionConfig reducedMotion="user">
      <SiteContext value={value}>
        <CartProvider>
          <DishWindowProvider>{children}</DishWindowProvider>
        </CartProvider>
      </SiteContext>
    </MotionConfig>
  );
}
