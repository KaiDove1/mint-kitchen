import { business } from "@/data/business";

// Temporary placeholder home page: proves the Cloudflare pipeline works end to end.
// The design-system agent replaces this.
export default function Home() {
  const { address, hours, links, phone } = business;

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-8 px-6 py-16">
      <header className="flex flex-col gap-2">
        <h1 className="text-4xl font-semibold tracking-tight">{business.name}</h1>
        <p className="text-lg text-zinc-600">{business.tagline}</p>
      </header>

      <div className="flex flex-col gap-3 sm:flex-row">
        <a
          href={links.orderPickup}
          className="rounded-full bg-emerald-700 px-6 py-3 text-center font-medium text-white hover:bg-emerald-800"
        >
          Order pickup
        </a>
        <a
          href={links.orderDelivery}
          className="rounded-full border border-emerald-700 px-6 py-3 text-center font-medium text-emerald-800 hover:bg-emerald-50"
        >
          Order delivery
        </a>
      </div>

      <section aria-labelledby="hours-heading" className="flex flex-col gap-2">
        <h2 id="hours-heading" className="text-xl font-semibold">
          Takeout hours
        </h2>
        <ul>
          {hours.map((h) => (
            <li key={h.day}>
              <span className="font-medium">{h.day}</span>: {h.open} – {h.close}
              {"note" in h && h.note ? ` (${h.note})` : null}
            </li>
          ))}
        </ul>
        <p className="text-zinc-600">{business.closedNote}</p>
      </section>

      <section aria-labelledby="visit-heading" className="flex flex-col gap-1">
        <h2 id="visit-heading" className="text-xl font-semibold">
          Visit &amp; contact
        </h2>
        <a href={links.maps} className="underline">
          {address.street}, {address.city}, {address.region} {address.postalCode}
        </a>
        <a href={phone.href} className="underline">
          {phone.display}
        </a>
        <a href={`mailto:${business.email}`} className="underline">
          {business.email}
        </a>
        <a href={links.instagram} className="underline">
          Instagram
        </a>
      </section>
    </main>
  );
}
