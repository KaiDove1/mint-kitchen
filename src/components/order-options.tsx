import { orderOptions } from "@/data/business";
import { ArrowIcon, BagIcon, ScooterIcon } from "./ui/icons";

/** All three ways to order as a tidy list of links. */
export function OrderOptions() {
  return (
    <ul className="divide-y divide-line overflow-hidden rounded-2xl bg-white ring-1 ring-line">
      {orderOptions.map((option) => (
        <li key={option.id}>
          <a
            href={option.href}
            className="group flex min-h-16 items-center gap-4 px-5 py-3 transition-colors hover:bg-lime-soft"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-forest text-white">
              {option.id === "delivery" ? <ScooterIcon /> : <BagIcon />}
            </span>
            <span className="flex-1">
              <span className="block font-semibold text-forest-deep">{option.label}</span>
              <span className="block text-sm text-muted">through {option.via}</span>
            </span>
            <ArrowIcon className="text-forest transition-transform group-hover:translate-x-1" />
          </a>
        </li>
      ))}
    </ul>
  );
}
