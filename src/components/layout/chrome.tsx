import { CartDrawer } from "@/components/cart/cart-drawer";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { MobileOrderBar } from "@/components/layout/mobile-order-bar";

/** What stands around every page of the site. */
export function Chrome({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main id="main-content" className="flex-1 pb-20 lg:pb-0">
        {children}
      </main>
      <Footer />
      <MobileOrderBar />
      <CartDrawer />
    </>
  );
}
