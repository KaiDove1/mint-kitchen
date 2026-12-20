// Single source of truth for Mint Kitchen's business details.
// Copied from the old site (mint-kitchen.com) on 2026-12-19. Confirm with the owner before launch.

export const business = {
  name: "Mint Kitchen",
  tagline: "Authentic South Indian & Sri Lankan flavors in Charlottesville",
  address: {
    street: "221 Carlton Road, Suite 1",
    city: "Charlottesville",
    region: "VA",
    postalCode: "22902",
  },
  phone: { display: "(434) 229-6121", href: "tel:+14342296121" },
  email: "mintkitchen25@gmail.com",
  hours: [
    { day: "Thursday", open: "5:30 pm", close: "8:30 pm" },
    { day: "Friday", open: "5:00 pm", close: "8:00 pm", note: "Dosa Night" },
    { day: "Saturday", open: "12:00 pm", close: "7:30 pm" },
  ],
  closedNote: "Closed Sunday – Wednesday",
  links: {
    orderPickup: "https://mint-kitchen.square.site",
    orderDelivery:
      "https://www.doordash.com/store/mint-kitchen-charlottesville-charlottesville-35277102/75080747/",
    instagram: "https://instagram.com/mint_kitchen_25",
    maps: "https://www.google.com/maps/search/?api=1&query=221+Carlton+Road+Suite+1+Charlottesville+VA+22902",
  },
} as const;
