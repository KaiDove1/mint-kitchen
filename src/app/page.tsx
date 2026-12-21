import Image from "next/image";
import Link from "next/link";
import { OpenStatus } from "@/components/open-status";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { ArrowIcon, BagIcon, ClockIcon, PinIcon, ScooterIcon } from "@/components/ui/icons";
import { business } from "@/data/business";
import curryParotta from "../../public/images/curry-parotta.jpg";
import dosaCloseup from "../../public/images/dosa-closeup.jpg";
import dosaPlate from "../../public/images/dosa-plate.jpg";
import mangoLassi from "../../public/images/mango-lassi.jpg";
import meduVada from "../../public/images/medu-vada.jpg";
import spices from "../../public/images/spices.jpg";

// Photo captions only describe what is in each photo. Full menu + prices: TODO(owner) via the content agent.
const highlights = [
  { image: meduVada, name: "Medu Vada", text: "Crisp, savory lentil fritters with coconut chutney.", alt: "Three golden medu vada on a plate with coconut and tomato chutneys" },
  { image: curryParotta, name: "Curry & Parotta", text: "A rich curry with flaky, layered parotta.", alt: "A bowl of curry topped with fresh mint beside a folded parotta" },
  { image: mangoLassi, name: "Mango Lassi", text: "Cool, creamy mango and yogurt.", alt: "Mango lassi being poured from a steel cup into a tall glass" },
];

// Dish names from Mint Kitchen's own catering list (old site).
const southIndian = ["Idli", "Medu Vada", "Chicken 65", "Chicken Biryani", "Paneer Butter Masala", "Dal Tadka"];
const sriLankan = ["Kottu Parotta", "String Hoppers", "Puttu", "Rice & Curry", "Salmon Fish Curry", "Jackfruit Curry"];

export default function Home() {
  const { address, hours, links } = business;
  const dosaNight = hours.find((h) => h.note === "Dosa Night");

  return (
    <>
      {/* Hero */}
      <section className="overflow-hidden">
        <Container className="grid items-center gap-10 pt-8 pb-14 md:grid-cols-[1.05fr_1fr] md:gap-14 md:pt-14 md:pb-20">
          <div className="flex flex-col items-start gap-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-sm font-bold tracking-[0.14em] text-forest uppercase">
                Takeout · Charlottesville, VA
              </span>
              <OpenStatus />
            </div>

            <h1 className="text-[2.6rem] leading-[1.02] font-extrabold sm:text-6xl lg:text-7xl">
              South Indian &amp; Sri Lankan, <span className="text-forest">cooked with care.</span>
            </h1>

            <p className="max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
              Every dish is crafted to capture the rich traditions and vibrant flavors of South India and
              Sri Lanka, from Friday-night dosas to Sri Lankan rice and curry.
            </p>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <ButtonLink href={links.orderPickup} className="min-h-14 px-8 text-lg">
                <BagIcon />
                Order pickup
              </ButtonLink>
              <ButtonLink href={links.orderDelivery} variant="outline" className="min-h-14 px-8 text-lg">
                <ScooterIcon />
                Order delivery
              </ButtonLink>
            </div>

            <ul className="flex flex-col gap-2 pt-1 text-[0.95rem] text-ink sm:flex-row sm:gap-6">
              <li className="flex items-center gap-2">
                <ClockIcon className="text-forest" />
                Open {hours[0].day.slice(0, 3)} – {hours[hours.length - 1].day.slice(0, 3)} for takeout
              </li>
              <li>
                <a href={links.maps} className="flex items-center gap-2 underline-offset-4 hover:underline">
                  <PinIcon className="text-forest" />
                  {address.street.split(",")[0]}
                </a>
              </li>
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-md md:max-w-none">
            <div aria-hidden className="absolute -inset-4 -z-10 rounded-full bg-lime/35 blur-3xl md:-inset-8" />
            <div className="relative aspect-square overflow-hidden rounded-[var(--radius-card)] bg-white shadow-[0_30px_80px_-30px_rgba(12,58,29,0.35)]">
              <Image
                src={dosaPlate}
                alt="A folded golden dosa on a white plate with bowls of coconut chutney, sambar and tomato chutney"
                placeholder="blur"
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 768px) 50vw, 100vw"
                className="h-full w-full object-cover"
              />
            </div>
            {dosaNight ? (
              <div className="absolute -bottom-5 left-4 rotate-[-3deg] rounded-2xl bg-turmeric px-4 py-3 font-display text-forest-deep shadow-lg sm:left-8">
                <p className="text-xs font-bold tracking-widest uppercase">Every {dosaNight.day}</p>
                <p className="text-xl leading-tight font-extrabold">Dosa Night</p>
              </div>
            ) : null}
          </div>
        </Container>
      </section>

      {/* Dosa Night */}
      {dosaNight ? (
        <section aria-labelledby="dosa-night" className="bg-forest-deep text-white">
          <Container className="grid items-center gap-10 py-16 md:grid-cols-2 md:py-24">
            <div className="relative order-last aspect-[4/5] overflow-hidden rounded-[var(--radius-card)] md:order-first">
              <Image
                src={dosaCloseup}
                alt="Close-up of a crisp dosa folded over spiced filling with onion and cilantro"
                placeholder="blur"
                sizes="(min-width: 768px) 45vw, 100vw"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col items-start gap-5">
              <p className="rounded-full bg-turmeric px-3 py-1 text-sm font-bold text-forest-deep">
                {dosaNight.day}s · {dosaNight.display}
              </p>
              <h2 id="dosa-night" className="text-4xl font-extrabold text-white sm:text-5xl">
                Fridays are <span className="text-lime">Dosa Night.</span>
              </h2>
              <p className="max-w-md text-lg leading-relaxed text-white/80">
                Golden, crisp dosas straight off the griddle, served with chutneys and sambar. Order ahead
                for pickup or get them delivered.
              </p>
              <div className="flex flex-wrap gap-3">
                <ButtonLink href={links.orderPickup} variant="accent">
                  <BagIcon />
                  Order for Friday
                </ButtonLink>
                <ButtonLink href="/menu" variant="light">
                  See the menu
                </ButtonLink>
              </div>
            </div>
          </Container>
        </section>
      ) : null}

      {/* Highlights */}
      <section aria-labelledby="highlights" className="py-16 md:py-24">
        <Container>
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 id="highlights" className="text-3xl font-extrabold sm:text-5xl">
              A taste of our kitchen
            </h2>
            <Link
              href="/menu"
              className="group inline-flex items-center gap-2 font-semibold text-forest hover:underline"
            >
              See the full menu
              <ArrowIcon className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <ul className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3">
            {highlights.map((item, i) => {
              // On phones the odd last card spans both columns, so it gets a wider crop there.
              const wide = i === highlights.length - 1 && highlights.length % 2 === 1;
              return (
              <li
                key={item.name}
                className={`overflow-hidden rounded-[var(--radius-card)] bg-white ring-1 ring-line ${wide ? "col-span-2 md:col-span-1" : ""}`}
              >
                <div className={`overflow-hidden ${wide ? "aspect-[8/5] md:aspect-[4/5]" : "aspect-[4/5]"}`}>
                  <Image
                    src={item.image}
                    alt={item.alt}
                    placeholder="blur"
                    sizes="(min-width: 768px) 33vw, 50vw"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="p-4 sm:p-5">
                  <h3 className="text-lg font-bold sm:text-xl">{item.name}</h3>
                  <p className="mt-1 text-sm text-muted sm:text-base">{item.text}</p>
                </div>
              </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* Two cuisines */}
      <section aria-labelledby="cuisines" className="bg-white py-16 md:py-24">
        <Container>
          <h2 id="cuisines" className="max-w-2xl text-3xl font-extrabold sm:text-5xl">
            Two traditions, one kitchen.
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {[
              { title: "South Indian", items: southIndian, accent: "bg-lime-soft" },
              { title: "Sri Lankan", items: sriLankan, accent: "bg-turmeric-soft" },
            ].map((col) => (
              <div key={col.title} className={`rounded-[var(--radius-card)] p-7 sm:p-9 ${col.accent}`}>
                <h3 className="text-2xl font-extrabold">{col.title}</h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {col.items.map((dish) => (
                    <li key={dish} className="rounded-full bg-white px-4 py-2 font-medium text-forest-deep">
                      {dish}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Catering */}
      <section aria-labelledby="catering" className="py-16 md:py-24">
        <Container>
          <div className="grid overflow-hidden rounded-[var(--radius-card)] bg-white ring-1 ring-line md:grid-cols-2">
            <div className="flex flex-col items-start justify-center gap-5 p-8 sm:p-12">
              <p className="text-sm font-bold tracking-[0.14em] text-forest uppercase">Catering</p>
              <h2 id="catering" className="text-3xl font-extrabold sm:text-4xl">
                Feeding a crowd? We cater.
              </h2>
              <p className="max-w-md text-lg leading-relaxed text-muted">
                Biryanis, curries, Sri Lankan specialties and sweets for parties, offices and family
                gatherings. Tell us about your event and we&apos;ll help you plan the spread.
              </p>
              <div className="flex flex-wrap gap-3">
                <ButtonLink href="/catering">
                  Plan your catering
                  <ArrowIcon />
                </ButtonLink>
                <ButtonLink href={business.phone.href} variant="outline">
                  Call {business.phone.display}
                </ButtonLink>
              </div>
            </div>
            <div className="relative min-h-64 md:min-h-full">
              <Image
                src={spices}
                alt="Mint leaves, dried red chilies, cinnamon, cardamom and other whole spices on white"
                placeholder="blur"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
