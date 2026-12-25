import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HoursList } from "@/components/hours-list";
import { OpenStatus } from "@/components/open-status";
import { OrderOptions } from "@/components/order-options";
import { PageHeader } from "@/components/page-header";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { ArrowIcon, InstagramIcon, MailIcon, PhoneIcon, PinIcon } from "@/components/ui/icons";
import { business } from "@/data/business";
import meduVada from "../../../public/images/medu-vada.jpg";
import mangoLassi from "../../../public/images/mango-lassi.jpg";

export const metadata: Metadata = {
  title: "Contact | Mint Kitchen",
  description: "Call, email or find Mint Kitchen at 221 Carlton Road, Charlottesville. Takeout hours and ordering links.",
};

// A contact form can come later from the forms agent (needs email sending + spam protection). Phone and email work now.
export default function ContactPage() {
  const { address, links, phone, email } = business;

  const ways = [
    { icon: PhoneIcon, label: "Call", value: phone.display, href: phone.href },
    { icon: MailIcon, label: "Email", value: email, href: `mailto:${email}` },
    { icon: InstagramIcon, label: "Instagram", value: links.instagramHandle, href: links.instagram },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Say hello."
        aside={
          // Two tilted photos, like snapshots pinned to a board. Hidden on phones to keep the page short.
          <div aria-hidden className="relative hidden h-56 md:block">
            <div className="absolute top-2 right-40 w-36 rotate-[-6deg] rounded-xl bg-white p-2 shadow-lg ring-1 ring-line">
              <Image src={meduVada} alt="" placeholder="blur" sizes="144px" className="aspect-[3/4] rounded-lg object-cover" />
            </div>
            <div className="absolute top-6 right-4 w-36 rotate-[5deg] rounded-xl bg-white p-2 shadow-lg ring-1 ring-line">
              <Image src={mangoLassi} alt="" placeholder="blur" sizes="144px" className="aspect-[3/4] rounded-lg object-cover" />
            </div>
          </div>
        }
      >
        <p>Questions, a big order or catering? Call, email or message us. We&apos;re happy to help.</p>
      </PageHeader>

      <Container className="grid items-start gap-6 py-10 md:grid-cols-2 md:py-14">
        {/* Reach us */}
        <section aria-labelledby="reach" className="overflow-hidden rounded-[var(--radius-card)] bg-white ring-1 ring-line">
          <h2 id="reach" className="sr-only">
            Ways to reach us
          </h2>
          <ul className="divide-y divide-line">
            {ways.map((way) => (
              <li key={way.label}>
                <a href={way.href} className="group flex items-center gap-4 px-6 py-4 transition-colors hover:bg-lime-soft">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-lime-soft text-forest group-hover:bg-white">
                    <way.icon />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm text-muted">{way.label}</span>
                    <span className="block font-semibold break-words text-forest-deep">{way.value}</span>
                  </span>
                  <ArrowIcon className="hidden shrink-0 text-forest transition-transform group-hover:translate-x-1 sm:block" />
                </a>
              </li>
            ))}
          </ul>

          {/* Address with a directions button, on a dark green kolam panel */}
          <div className="bg-kolam-light flex flex-col gap-4 bg-forest-deep px-6 py-6 text-white sm:flex-row sm:items-center sm:justify-between">
            <div className="flex gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white/10 text-lime">
                <PinIcon />
              </span>
              <div>
                <p className="text-sm text-white/70">Pick up at</p>
                <p className="font-semibold">
                  {address.street}
                  <br />
                  {address.city}, {address.region} {address.postalCode}
                </p>
              </div>
            </div>
            <ButtonLink href={links.maps} variant="accent" className="shrink-0">
              Get directions
            </ButtonLink>
          </div>
        </section>

        {/* Hours + ordering */}
        <div className="flex flex-col gap-6">
          <section aria-labelledby="hours" className="rounded-[var(--radius-card)] bg-white px-6 py-5 ring-1 ring-line">
            <div className="mb-1 flex flex-wrap items-center justify-between gap-3">
              <h2 id="hours" className="text-xl font-bold">
                Takeout hours
              </h2>
              <OpenStatus />
            </div>
            <HoursList />
          </section>

          <section aria-labelledby="order">
            <h2 id="order" className="sr-only">
              Order online
            </h2>
            <OrderOptions />
          </section>
        </div>
      </Container>

      <Container className="pb-14 md:pb-20">
        <Link
          href="/catering"
          className="group flex items-center justify-between gap-4 rounded-[var(--radius-card)] bg-turmeric px-6 py-5 font-display text-xl font-extrabold text-forest-deep sm:px-8 sm:text-2xl"
        >
          Planning a party? See our catering menu
          <ArrowIcon className="size-6 shrink-0 transition-transform group-hover:translate-x-1" />
        </Link>
      </Container>
    </>
  );
}
