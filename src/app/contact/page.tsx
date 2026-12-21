import type { Metadata } from "next";
import { ComingSoon } from "@/components/coming-soon";
import { business } from "@/data/business";

export const metadata: Metadata = { title: "Contact | Mint Kitchen" };

// Placeholder: the forms agent replaces this with the contact form.
export default function ContactPage() {
  return (
    <ComingSoon title="Contact">
      <p>
        Call us at {business.phone.display} or email{" "}
        <a className="font-semibold text-forest underline" href={`mailto:${business.email}`}>
          {business.email}
        </a>
        . A contact form is coming soon.
      </p>
    </ComingSoon>
  );
}
