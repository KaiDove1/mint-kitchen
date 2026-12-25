import type { Metadata } from "next";
import Image from "next/image";
import { DishMarquee } from "@/components/dish-marquee";
import { PageHeader } from "@/components/page-header";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { MailIcon, PhoneIcon } from "@/components/ui/icons";
import { business } from "@/data/business";
import { cateringMenu } from "@/data/catering";
import curryParotta from "../../../public/images/curry-parotta.jpg";
import dosaPlate from "../../../public/images/dosa-plate.jpg";
import spices from "../../../public/images/spices.jpg";

export const metadata: Metadata = {
  title: "Catering | Mint Kitchen",
  description:
    "South Indian and Sri Lankan catering in Charlottesville: biryanis, curries, Sri Lankan specialties, starters and sweets.",
};

const cateringEmail = `mailto:${business.email}?subject=${encodeURIComponent("Catering inquiry")}`;

const steps = [
  { title: "Pick your dishes", text: "Mix South Indian and Sri Lankan as you like." },
  { title: "Get in touch", text: "Call or email with your date, guest count and dishes." },
  { title: "We confirm", text: "We'll go over quantities, pricing and pickup time." },
];

// Each group gets its own accent so the menu reads like a set of cards, not one long list.
const accents = ["bg-turmeric", "bg-lime", "bg-forest text-white", "bg-turmeric-soft", "bg-lime-soft"];

// The inquiry form comes later from the forms agent. Until then, people call or email.
export default function CateringPage() {
  const dishCount = cateringMenu.reduce((n, group) => n + group.dishes.length, 0);

  return (
    <>
      <PageHeader
        eyebrow="Catering"
        title="Feeding a crowd? We cater."
        aside={
          // A small fan of photos. Hidden on phones to keep the page short.
          <div aria-hidden className="relative hidden h-64 md:block">
            <div className="absolute top-6 left-2 w-40 rotate-[-8deg] rounded-xl bg-white p-2 shadow-lg ring-1 ring-line">
              <Image src={curryParotta} alt="" placeholder="blur" sizes="160px" className="aspect-[3/4] rounded-lg object-cover" />
            </div>
            <div className="absolute top-0 left-1/2 z-10 w-44 -translate-x-1/2 rounded-xl bg-white p-2 shadow-xl ring-1 ring-line">
              <Image src={dosaPlate} alt="" placeholder="blur" sizes="176px" className="aspect-[3/4] rounded-lg object-cover" />
            </div>
            <div className="absolute top-8 right-2 w-40 rotate-[7deg] rounded-xl bg-white p-2 shadow-lg ring-1 ring-line">
              <Image src={spices} alt="" placeholder="blur" sizes="160px" className="aspect-[3/4] rounded-lg object-cover" />
            </div>
          </div>
        }
      >
        <p>Biryanis, curries, Sri Lankan specialties and sweets for parties, offices and family gatherings.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink href={business.phone.href}>
            <PhoneIcon />
            Call {business.phone.display}
          </ButtonLink>
          <ButtonLink href={cateringEmail} variant="outline">
            <MailIcon />
            Email us
          </ButtonLink>
        </div>
      </PageHeader>

      <DishMarquee tone="light" />

      {/* Menu */}
      <section aria-labelledby="catering-menu" className="py-12 md:py-16">
        <Container>
          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <h2 id="catering-menu" className="text-3xl font-extrabold sm:text-4xl">
              Catering menu
            </h2>
            <p className="text-muted">{dishCount} dishes · ask us about portions and pricing</p>
          </div>

          {/* Masonry columns, so short and long groups pack together without gaps. */}
          <div className="gap-5 sm:columns-2 lg:columns-3">
            {cateringMenu.map((group, i) => (
              <div
                key={group.title}
                className="mb-5 break-inside-avoid overflow-hidden rounded-[var(--radius-card)] bg-white ring-1 ring-line"
              >
                <div className={`flex items-baseline justify-between px-6 py-4 ${accents[i % accents.length]}`}>
                  <h3 className="text-xl font-extrabold text-inherit">{group.title}</h3>
                  <span className="text-sm font-semibold opacity-80">{group.dishes.length}</span>
                </div>
                <ul className="divide-y divide-line px-6 py-2">
                  {group.dishes.map((dish) => (
                    <li key={dish} className="py-2.5 text-ink">
                      {dish}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* How it works, as one more card in the flow */}
            <div className="bg-kolam-light mb-5 break-inside-avoid rounded-[var(--radius-card)] bg-forest-deep p-6 text-white">
              <h3 className="text-xl font-extrabold text-white">How it works</h3>
              <ol className="mt-4 flex flex-col gap-4">
                {steps.map((step, n) => (
                  <li key={step.title} className="flex gap-3">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-lime font-display font-bold text-forest-deep">
                      {n + 1}
                    </span>
                    <div>
                      <p className="font-semibold">{step.title}</p>
                      <p className="text-sm text-white/75">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-6 flex flex-wrap gap-3">
                <ButtonLink href={business.phone.href} variant="accent">
                  <PhoneIcon />
                  Call us
                </ButtonLink>
                <ButtonLink href={cateringEmail} variant="light">
                  <MailIcon />
                  Email us
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
