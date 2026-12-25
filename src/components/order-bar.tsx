import { business } from "@/data/business";
import { BagIcon, ScooterIcon } from "./ui/icons";

// Always-visible ordering on phones. Desktop uses the header button and page CTAs instead.
export function OrderBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-cream/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
      <div className="grid grid-cols-2 gap-3">
        <a
          href={business.links.orderPickup}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-forest font-semibold text-white"
        >
          <BagIcon />
          Pickup
        </a>
        <a
          href={business.links.orderDelivery}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-forest bg-white font-semibold text-forest"
        >
          <ScooterIcon />
          Delivery
        </a>
      </div>
    </div>
  );
}
