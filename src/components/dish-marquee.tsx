import { cateringMenu } from "@/data/catering";

// A slow ticker of real dish names (from the catering menu). Decorative: the same names are listed on /catering.
const featured = [
  "Dosa",
  ...cateringMenu.flatMap((group) => group.dishes).filter((dish) =>
    [
      "Kottu Parotta",
      "String Hoppers",
      "Chicken 65",
      "Medu Vada",
      "Mutton Biryani",
      "Puttu",
      "Butter Chicken",
      "Tender Jackfruit Curry",
      "Falooda",
      "Mango Lassi",
      "Idli",
      "Gulab Jamun",
    ].includes(dish),
  ),
];

export function DishMarquee({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const dark = tone === "dark";
  const items = [...featured, ...featured];

  return (
    <div
      aria-hidden
      className={`overflow-hidden border-y py-4 ${
        dark ? "border-white/10 bg-forest-deep text-white" : "border-line bg-lime-soft text-forest-deep"
      }`}
    >
      <ul className="flex w-max motion-safe:animate-marquee">
        {items.map((dish, i) => (
          <li key={i} className="flex items-center font-display text-2xl font-extrabold tracking-tight whitespace-nowrap sm:text-3xl">
            <span className="px-6">{dish}</span>
            <span className={dark ? "text-lime" : "text-turmeric"}>✦</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
