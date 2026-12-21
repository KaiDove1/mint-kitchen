import type { Metadata } from "next";
import { ComingSoon } from "@/components/coming-soon";

export const metadata: Metadata = { title: "Menu | Mint Kitchen" };

// Placeholder: the content agent replaces this with the full menu from src/data/.
export default function MenuPage() {
  return (
    <ComingSoon title="Menu">
      <p>Our full menu is coming to this page soon. In the meantime, you can see everything we have today on our online ordering page.</p>
    </ComingSoon>
  );
}
