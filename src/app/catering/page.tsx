import type { Metadata } from "next";
import { ComingSoon } from "@/components/coming-soon";

export const metadata: Metadata = { title: "Catering | Mint Kitchen" };

// Placeholder: the content and forms agents replace this with the catering menu and inquiry form.
export default function CateringPage() {
  return (
    <ComingSoon title="Catering">
      <p>We cater parties, offices and family gatherings. Our catering menu and request form are coming soon. For now, give us a call to plan your event.</p>
    </ComingSoon>
  );
}
