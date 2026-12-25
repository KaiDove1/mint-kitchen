// Single source of truth for Mint Kitchen's business details.
// Copied from the old site (mint-kitchen.com) on 2026-12-19. Confirm with the owner before launch.

export type OpeningHours = {
  day: string;
  /** 0 = Sunday … 6 = Saturday (America/New_York) */
  dayIndex: number;
  /** 24h "HH:MM", used for the "open now" status and structured data */
  opens: string;
  closes: string;
  /** Human-friendly times shown on the site */
  display: string;
  note?: string;
};

export const business = {
  name: "Mint Kitchen",
  tagline: "Authentic South Indian & Sri Lankan flavors in Charlottesville",
  timeZone: "America/New_York",
  address: {
    street: "221 Carlton Road, Suite 1",
    city: "Charlottesville",
    region: "VA",
    postalCode: "22902",
  },
  phone: { display: "(434) 229-6121", href: "tel:+14342296121" },
  email: "mintkitchen25@gmail.com",
  hours: [
    { day: "Thursday", dayIndex: 4, opens: "17:30", closes: "20:30", display: "5:30 – 8:30 pm" },
    {
      day: "Friday",
      dayIndex: 5,
      opens: "17:00",
      closes: "20:00",
      display: "5:00 – 8:00 pm",
      note: "Dosa Night",
    },
    { day: "Saturday", dayIndex: 6, opens: "12:00", closes: "19:30", display: "12:00 – 7:30 pm" },
  ] satisfies OpeningHours[],
  closedNote: "Closed Sunday – Wednesday",
  links: {
    orderPickup: "https://mint-kitchen.square.site",
    orderDelivery:
      "https://www.doordash.com/store/mint-kitchen-charlottesville-charlottesville-35277102/75080747/",
    // Same DoorDash store page; customers switch it to pickup there (the old site links it the same way).
    orderDoorDashPickup:
      "https://www.doordash.com/store/mint-kitchen-charlottesville-charlottesville-35277102/75080747/",
    instagram: "https://instagram.com/mint_kitchen_25",
    instagramHandle: "@mint_kitchen_25",
    maps: "https://www.google.com/maps/search/?api=1&query=221+Carlton+Road+Suite+1+Charlottesville+VA+22902",
  },
} as const;

/** The three ways to order, in the order the old site shows them. */
export const orderOptions = [
  { id: "pickup", label: "Order pickup", via: "Square", href: business.links.orderPickup },
  { id: "delivery", label: "Order delivery", via: "DoorDash", href: business.links.orderDelivery },
  { id: "doordash-pickup", label: "Pickup on DoorDash", via: "DoorDash", href: business.links.orderDoorDashPickup },
] as const;

export const navigation = [
  { href: "/menu", label: "Menu" },
  { href: "/catering", label: "Catering" },
  { href: "/contact", label: "Contact" },
] as const;
