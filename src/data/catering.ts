// Catering menu, from the list on the old site (mint-kitchen.com), received 2026-12-24.
// Dish names are unchanged apart from capitalization and fixing "Sri Lakan Puttu". The groups are ours, to make the
// list easier to scan; Sri Lankan dishes drop the "Sri Lankan" prefix because they sit under that heading.
// TODO(owner): tray sizes / servings, prices or "ask for a quote", and vegetarian / spice markers.

export type CateringGroup = {
  title: string;
  dishes: readonly string[];
};

export const cateringMenu = [
  {
    title: "Biryani",
    dishes: [
      "Chicken Biryani (Bone-in)",
      "Chicken Biryani (Boneless)",
      "Mutton Biryani",
      "Veg Biryani",
      "Paneer Biryani",
    ],
  },
  {
    title: "Curries",
    dishes: [
      "Chicken Curry",
      "Mutton Curry",
      "Butter Chicken",
      "Chicken Tikka Masala",
      "Chicken Korma",
      "Paneer Butter Masala",
      "Palak Paneer",
      "Dal Tadka",
      "Chickpea Curry",
      "Fried Eggplant Curry",
      "Potato Curry (Coconut Milk)",
    ],
  },
  {
    title: "Sri Lankan",
    dishes: [
      "Rice and Curry",
      "Kottu Parotta",
      "String Hoppers",
      "Puttu",
      "Coconut Milk Rice",
      "Salmon Fish Curry",
      "Dal Curry",
      "Tender Jackfruit Curry",
      "Fish and Veg Rolls",
    ],
  },
  {
    title: "Starters & sides",
    dishes: ["Chicken 65", "Samosa", "Medu Vada", "Idli", "Parotta"],
  },
  {
    title: "Sweets & drinks",
    dishes: ["Kesari (Sooji Halwa)", "Gulab Jamun", "Mango Lassi", "Falooda"],
  },
] as const satisfies readonly CateringGroup[];
