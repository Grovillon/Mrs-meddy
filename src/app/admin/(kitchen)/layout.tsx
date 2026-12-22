import type { Metadata } from "next";
import { Commissioner } from "next/font/google";
import "@/components/admin/admin.css";

/* The site's own letters have no Greek in them. */
const commissioner = Commissioner({
  variable: "--font-commissioner",
  subsets: ["greek", "latin"],
  axes: ["FLAR", "VOLM"],
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Κουζίνα", template: "%s | Κουζίνα Mrs Meddy" },
  description: "",
  robots: { index: false, follow: false },
};

/** The kitchen's side of the site, in Greek. */
export default function KitchenLayout({ children }: { children: React.ReactNode }) {
  return (
    <div lang="el" className={`desk ${commissioner.variable}`}>
      {children}
    </div>
  );
}
