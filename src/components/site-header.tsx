import Image from "next/image";
import Link from "next/link";
import { business, navigation } from "@/data/business";
import logo from "../../public/images/logo.png";
import { ButtonLink } from "./ui/button-link";
import { Container } from "./ui/container";
import { BagIcon } from "./ui/icons";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-cream/90 backdrop-blur supports-[backdrop-filter]:bg-cream/75">
      <Container className="flex h-18 items-center justify-between gap-4 md:h-22">
        <Link href="/" className="shrink-0" aria-label={`${business.name} home`}>
          <Image
            src={logo}
            alt=""
            className="h-13 w-auto md:h-16"
            sizes="80px"
            loading="eager"
          />
        </Link>

        <nav aria-label="Main" className="flex items-center gap-1 sm:gap-2">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-2 text-[0.95rem] font-semibold text-forest-deep transition-colors hover:bg-lime-soft sm:px-4"
            >
              {item.label}
            </Link>
          ))}
          {/* Phones get the fixed order bar instead. */}
          <div className="ml-2 hidden md:block">
            <ButtonLink href={business.links.orderPickup}>
              <BagIcon />
              Order now
            </ButtonLink>
          </div>
        </nav>
      </Container>
    </header>
  );
}
