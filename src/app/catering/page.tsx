import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { MailIcon, PhoneIcon } from "@/components/ui/icons";
import { business } from "@/data/business";
import { cateringMenu } from "@/data/catering";

export const metadata: Metadata = {
  title: "Catering | Mint Kitchen",
  description:
    "South Indian and Sri Lankan catering in Charlottesville: biryanis, curries, Sri Lankan specialties, starters and sweets.",
};

const cateringEmail = `mailto:${business.email}?subject=${encodeURIComponent("Catering inquiry")}`;

const steps = [
  { title: "Pick your dishes", text: "Choose from the menu below. Mix South Indian and Sri Lankan as you like." },
  { title: "Get in touch", text: "Call or email with your date, number of guests and the dishes you'd like." },
  { title: "We confirm", text: "We'll go over quantities, pricing and pickup time with you." },
];

// The inquiry form comes later from the forms agent. Until then, people call or email.
export default function CateringPage() {
  const dishCount = cateringMenu.reduce((n, group) => n + group.dishes.length, 0);

  return (
    <>
      <PageHeader eyebrow="Catering" title="Feeding a crowd? We cater.">
        <p>
          Biryanis, curries, Sri Lankan specialties and sweets for parties, offices and family gatherings.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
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

      {/* How it works */}
      <section aria-labelledby="how" className="border-y border-line bg-white">
        <Container className="py-12 md:py-14">
          <h2 id="how" className="sr-only">
            How catering works
          </h2>
          <ol className="grid gap-8 md:grid-cols-3">
            {steps.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-lime-soft font-display font-bold text-forest-deep">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-bold">{step.title}</h3>
                  <p className="mt-1 text-muted">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Menu */}
      <section aria-labelledby="catering-menu" className="py-16 md:py-20">
        <Container>
          <div className="mb-10 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <h2 id="catering-menu" className="text-3xl font-extrabold sm:text-4xl">
              Catering menu
            </h2>
            <p className="text-muted">{dishCount} dishes · ask us about portions and pricing</p>
          </div>

          <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {cateringMenu.map((group) => (
              <div key={group.title}>
                <h3 className="border-b-2 border-forest pb-2 text-xl font-bold">{group.title}</h3>
                <ul className="mt-2 divide-y divide-line">
                  {group.dishes.map((dish) => (
                    <li key={dish} className="py-2.5 text-ink">
                      {dish}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Closing call to action */}
      <section className="pb-16 md:pb-24">
        <Container>
          <div className="flex flex-col items-start gap-5 rounded-[var(--radius-card)] bg-forest-deep p-8 text-white sm:p-12 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-extrabold text-white sm:text-3xl">Planning an event?</h2>
              <p className="mt-2 text-white/80">Tell us the date and how many people, and we&apos;ll help with the rest.</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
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
        </Container>
      </section>
    </>
  );
}
