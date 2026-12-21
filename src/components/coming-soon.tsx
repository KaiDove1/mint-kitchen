import { business } from "@/data/business";
import { ButtonLink } from "./ui/button-link";
import { Container } from "./ui/container";
import { BagIcon, PhoneIcon } from "./ui/icons";

// Temporary page body so the main navigation never hits a 404 while the real pages are built.
export function ComingSoon({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Container className="flex flex-col items-start gap-6 py-20 md:py-28">
      <h1 className="text-4xl font-extrabold sm:text-6xl">{title}</h1>
      <div className="max-w-xl text-lg leading-relaxed text-muted">{children}</div>
      <div className="flex flex-wrap gap-3">
        <ButtonLink href={business.links.orderPickup}>
          <BagIcon />
          Order pickup
        </ButtonLink>
        <ButtonLink href={business.phone.href} variant="outline">
          <PhoneIcon />
          {business.phone.display}
        </ButtonLink>
      </div>
    </Container>
  );
}
