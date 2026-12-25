import type { Metadata } from "next";
import { HoursList } from "@/components/hours-list";
import { OpenStatus } from "@/components/open-status";
import { OrderOptions } from "@/components/order-options";
import { PageHeader } from "@/components/page-header";
import { Container } from "@/components/ui/container";
import { InstagramIcon, MailIcon, PhoneIcon, PinIcon } from "@/components/ui/icons";
import { business } from "@/data/business";

export const metadata: Metadata = {
  title: "Contact | Mint Kitchen",
  description: "Call, email or find Mint Kitchen at 221 Carlton Road, Charlottesville. Takeout hours and ordering links.",
};

// A contact form can come later from the forms agent (needs email sending + spam protection). Phone and email work now.
export default function ContactPage() {
  const { address, links, phone, email } = business;

  const ways = [
    { icon: PhoneIcon, label: "Call us", value: phone.display, href: phone.href },
    { icon: MailIcon, label: "Email", value: email, href: `mailto:${email}` },
    {
      icon: PinIcon,
      label: "Pick up at",
      value: `${address.street}, ${address.city}, ${address.region} ${address.postalCode}`,
      href: links.maps,
      action: "Get directions",
    },
    { icon: InstagramIcon, label: "Instagram", value: links.instagramHandle, href: links.instagram },
  ];

  return (
    <>
      <PageHeader eyebrow="Contact" title="Get in touch">
        <p>Questions, a big order or catering? Call or email us. We&apos;re happy to help.</p>
      </PageHeader>

      <Container className="grid gap-10 pb-16 md:grid-cols-[1.25fr_1fr] md:gap-14 md:pb-24">
        <ul className="grid gap-4 sm:grid-cols-2">
          {ways.map((way) => (
            <li key={way.label}>
              <a
                href={way.href}
                className="group flex h-full items-start gap-4 rounded-2xl bg-white p-5 ring-1 ring-line transition-colors hover:ring-forest sm:flex-col sm:gap-3 sm:p-6"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-lime-soft text-forest">
                  <way.icon />
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-1">
                  <span className="text-sm font-semibold text-muted">{way.label}</span>
                  <span className="font-semibold break-words text-forest-deep">{way.value}</span>
                  {way.action ? (
                    <span className="mt-1 text-sm font-semibold text-forest group-hover:underline">
                      {way.action} →
                    </span>
                  ) : null}
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-10">
          <section aria-labelledby="hours">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <h2 id="hours" className="text-2xl font-bold">
                Takeout hours
              </h2>
              <OpenStatus />
            </div>
            <HoursList />
          </section>

          <section aria-labelledby="order">
            <h2 id="order" className="mb-3 text-2xl font-bold">
              Order online
            </h2>
            <OrderOptions />
          </section>
        </div>
      </Container>
    </>
  );
}
