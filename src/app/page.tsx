import Image from "next/image";
import { DishMarquee } from "@/components/dish-marquee";
import { DosaNightBadge } from "@/components/dosa-night-badge";
import { OpenStatus } from "@/components/open-status";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { ArrowIcon, BagIcon, ScooterIcon } from "@/components/ui/icons";
import { business } from "@/data/business";
import curryParotta from "../../public/images/curry-parotta.jpg";
import dosaCloseup from "../../public/images/dosa-closeup.jpg";
import dosaPlate from "../../public/images/dosa-plate.jpg";
import mangoLassi from "../../public/images/mango-lassi.jpg";
import meduVada from "../../public/images/medu-vada.jpg";
import spices from "../../public/images/spices.jpg";

// Gallery strip. Names only describe what is in each photo. The menu and prices live on the Square ordering page.
const gallery = [
  { image: meduVada, name: "Medu Vada", alt: "Three golden medu vada on a plate with coconut and tomato chutneys" },
  { image: dosaPlate, name: "Dosa", alt: "A folded golden dosa on a white plate with bowls of coconut chutney, sambar and tomato chutney" },
  { image: curryParotta, name: "Curry & Parotta", alt: "A bowl of curry topped with fresh mint beside a folded parotta" },
  { image: mangoLassi, name: "Mango Lassi", alt: "Mango lassi being poured from a steel cup into a tall glass" },
];

export default function Home() {
  const { hours, links } = business;
  const dosaNight = hours.find((h) => h.note === "Dosa Night");

  return (
    <>
      {/* Hero: full-bleed photo with a slow drift, standing in for a video until the owner can film one. */}
      {/* Phones: photo on top fading into the text. Larger screens: text over the photo. */}
      <section className="relative isolate flex flex-col overflow-hidden bg-[#140f08] md:min-h-[86vh] md:flex-row">
        <div aria-hidden className="relative h-[46svh] min-h-72 md:absolute md:inset-0 md:-z-10 md:h-auto">
          <Image
            src={dosaCloseup}
            alt=""
            placeholder="blur"
            loading="eager"
            fetchPriority="high"
            fill
            sizes="100vw"
            className="object-cover object-[30%_20%] will-change-transform motion-safe:animate-hero-drift"
          />
          {/* Warm near-black shade (not green) so the dosa stays golden while the text stays readable. */}
          <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-[#140f08] md:bg-linear-to-r md:from-[#140f08]/90 md:via-[#140f08]/60 md:to-transparent" />
        </div>

        <Container className="relative -mt-14 pb-10 md:mt-0 md:flex md:items-center md:py-20">
          <div className="flex max-w-2xl flex-col items-start gap-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-sm font-bold tracking-[0.14em] text-lime uppercase">
                Takeout · Charlottesville, VA
              </span>
              <OpenStatus />
            </div>

            <h1 className="text-[2.6rem] leading-[1.02] font-extrabold text-white sm:text-6xl lg:text-7xl">
              South Indian &amp; Sri Lankan, <span className="text-lime">cooked with care.</span>
            </h1>

            <p className="max-w-xl text-lg leading-relaxed text-white/85 sm:text-xl">
              Every dish is crafted to capture the rich traditions and vibrant flavors of South India and
              Sri Lanka.
            </p>

            {/* Hidden on phones: the sticky order bar (OrderBar) already shows Pickup and Delivery there. */}
            <div className="hidden w-full gap-3 sm:flex sm:w-auto sm:flex-row">
              <ButtonLink href={links.orderPickup} variant="accent" className="min-h-14 px-8 text-lg">
                <BagIcon />
                Order pickup
              </ButtonLink>
              <ButtonLink href={links.orderDelivery} variant="light" className="min-h-14 px-8 text-lg">
                <ScooterIcon />
                Order delivery
              </ButtonLink>
            </div>

            <p className="text-[0.95rem] text-white/80">
              Open {hours[0].day} – {hours[hours.length - 1].day} ·{" "}
              <a href={links.orderDoorDashPickup} className="font-semibold text-white underline underline-offset-4 hover:text-lime">
                Pickup on DoorDash
              </a>
            </p>
          </div>
        </Container>
      </section>

      {/* Dosa Night */}
      {dosaNight ? (
        <section aria-labelledby="dosa-night" className="bg-turmeric">
          <Container className="flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between md:py-10">
            <div className="flex items-center gap-5 sm:gap-7">
              {/* Sticker that overlaps the photo above on larger screens. */}
              <DosaNightBadge tone="forest" className="w-24 shrink-0 text-base sm:w-32 sm:text-lg md:-my-16 md:w-40 md:text-xl" />
              <div>
                <h2 id="dosa-night" className="text-3xl font-extrabold sm:text-4xl">
                  {dosaNight.day}s are Dosa Night.
                </h2>
                <p className="mt-2 max-w-xl text-lg text-forest-deep/85">
                  Golden, crisp dosas straight off the griddle, served with chutneys and sambar.
                </p>
              </div>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <ButtonLink href={links.orderPickup}>
                <BagIcon />
                Order for {dosaNight.day}
              </ButtonLink>
              <ButtonLink href={links.orderDelivery} variant="light">
                <ScooterIcon />
                Get it delivered
              </ButtonLink>
            </div>
          </Container>
        </section>
      ) : null}

      {/* Gallery strip */}
      <section aria-labelledby="gallery" className="bg-kolam py-12 md:py-16">
        <Container className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <h2 id="gallery" className="text-3xl font-extrabold sm:text-5xl">
            From our kitchen
          </h2>
          {/* No menu page on the site: the live menu and prices are on the Square ordering page. */}
          <a
            href={links.orderPickup}
            className="group inline-flex items-center gap-2 font-semibold text-forest hover:underline"
          >
            Browse the menu &amp; order
            <ArrowIcon className="transition-transform group-hover:translate-x-1" />
          </a>
        </Container>

        {/* Swipeable on phones, four across on larger screens. */}
        <div role="region" aria-label="Photos of our food" tabIndex={0} className="overflow-x-auto md:overflow-visible">
          <ul className="grid snap-x snap-mandatory auto-cols-[72%] grid-flow-col gap-2 sm:auto-cols-[42%] md:grid-flow-row md:grid-cols-4">
            {gallery.map((item) => (
              <li key={item.name} className="snap-start">
                <div className="relative aspect-[3/4] overflow-hidden bg-white">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    placeholder="blur"
                    fill
                    sizes="(min-width: 768px) 25vw, (min-width: 640px) 42vw, 72vw"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <p className="px-5 pt-3 font-semibold text-forest-deep md:px-4">{item.name}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <DishMarquee />

      {/* Catering */}
      <section aria-labelledby="catering" className="py-12 md:py-16">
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
