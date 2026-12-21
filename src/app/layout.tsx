import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import { OrderBar } from "@/components/order-bar";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Mint Kitchen | South Indian & Sri Lankan Takeout in Charlottesville",
  description:
    "Authentic South Indian and Sri Lankan food in Charlottesville, VA. Order pickup or delivery, Friday Dosa Night, and catering.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${figtree.variable} ${bricolage.variable} h-full`}>
      <body className="flex min-h-full flex-col pb-20 md:pb-0">
        <a
          href="#main"
          className="sr-only z-50 rounded-full bg-forest px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <OrderBar />
      </body>
    </html>
  );
}
