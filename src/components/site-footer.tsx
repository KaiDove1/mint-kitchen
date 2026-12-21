import Link from "next/link";
import { business, navigation } from "@/data/business";
import { HoursList } from "./hours-list";
import { Container } from "./ui/container";
import { InstagramIcon, MailIcon, PhoneIcon, PinIcon } from "./ui/icons";

export function SiteFooter() {
  const { address, links, phone } = business;
  const year = new Date().getFullYear();

  return (
    <footer className="bg-forest-deep text-white">
      <Container className="grid gap-12 py-14 md:grid-cols-[1.2fr_1fr_1fr] md:py-18">
        <div className="flex flex-col gap-4">
          <p className="font-display text-3xl font-extrabold tracking-tight">{business.name}</p>
          <p className="max-w-xs text-white/75">
            South Indian and Sri Lankan cooking for takeout in Charlottesville.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={links.orderPickup}
              className="inline-flex min-h-11 items-center rounded-full bg-lime px-5 font-semibold text-forest-deep hover:bg-[#9fc12a]"
            >
              Order pickup
            </a>
            <a
              href={links.orderDelivery}
              className="inline-flex min-h-11 items-center rounded-full border-2 border-white/40 px-5 font-semibold hover:border-white"
            >
              Order delivery
            </a>
          </div>
        </div>

        <div>
          <h2 className="mb-3 font-display text-lg font-bold text-lime">Takeout hours</h2>
          <HoursList tone="dark" />
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="mb-0 font-display text-lg font-bold text-lime">Find us</h2>
          <a href={links.maps} className="flex gap-3 hover:underline">
            <PinIcon className="mt-0.5 shrink-0" />
            <span>
              {address.street}
              <br />
              {address.city}, {address.region} {address.postalCode}
            </span>
          </a>
          <a href={phone.href} className="flex items-center gap-3 hover:underline">
            <PhoneIcon className="shrink-0" />
            {phone.display}
          </a>
          <a href={`mailto:${business.email}`} className="flex items-center gap-3 break-all hover:underline">
            <MailIcon className="shrink-0" />
            {business.email}
          </a>
          <a href={links.instagram} className="flex items-center gap-3 hover:underline">
            <InstagramIcon className="shrink-0" />
            {links.instagramHandle}
          </a>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-3 py-6 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {business.name}
          </p>
          <nav aria-label="Footer" className="flex gap-5">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-white">
                {item.label}
              </Link>
            ))}
          </nav>
        </Container>
      </div>
    </footer>
  );
}
