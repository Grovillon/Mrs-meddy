import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { getTexts } from "@/lib/content/texts";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT", "WONK"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTexts();
  const title = t.plain("google.home");
  const description = t.plain("google.home.text");
  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: title,
      template: `%s | ${siteConfig.name}`,
    },
    description,
    keywords: [
      "Greek food",
      "home cooked meals",
      "family trays",
      "meal delivery",
      "Greek olive oil",
      "Mrs Meddy",
    ],
    authors: [{ name: siteConfig.name }],
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      url: siteConfig.url,
      title,
      description,
      siteName: siteConfig.name,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    icons: {
      icon: "/mascot/mrs-meddy.png",
      apple: "/mascot/mrs-meddy.png",
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

/* The site itself, with its header and footer, is in (site); the kitchen's side of it is in admin. */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${jakarta.variable}`}>
      <body className="flex min-h-screen flex-col antialiased">{children}</body>
    </html>
  );
}
