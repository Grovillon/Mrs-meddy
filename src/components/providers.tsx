"use client";

import { MotionConfig } from "framer-motion";
import { DishWindowProvider } from "@/components/dish-window/dish-window";
import { CartProvider } from "@/lib/cart-context";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <CartProvider>
        <DishWindowProvider>{children}</DishWindowProvider>
      </CartProvider>
    </MotionConfig>
  );
}
