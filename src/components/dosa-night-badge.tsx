import { business } from "@/data/business";

/** Round sticker with "Every Friday • Dosa Night • 5:00 – 8:00 pm" running around the edge. */
export function DosaNightBadge({
  className = "",
  tone = "turmeric",
}: {
  className?: string;
  /** "turmeric" for dark or photo backgrounds, "forest" for the yellow band. */
  tone?: "turmeric" | "forest";
}) {
  const night = business.hours.find((h) => h.note === "Dosa Night");
  if (!night) return null;
  const forest = tone === "forest";

  const ring = `Every ${night.day} • ${night.note} • ${night.display} • `.toUpperCase();

  return (
    <div className={`relative aspect-square ${className}`}>
      <svg viewBox="0 0 200 200" aria-hidden className="absolute inset-0 size-full motion-safe:animate-spin-slow">
        <defs>
          <path id="dosa-badge-ring" d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0" />
        </defs>
        <circle cx="100" cy="100" r="99" className={forest ? "fill-forest-deep" : "fill-turmeric"} />
        <circle
          cx="100"
          cy="100"
          r="54"
          fill="none"
          className={forest ? "stroke-turmeric" : "stroke-forest-deep"}
          strokeWidth="1.5"
          strokeDasharray="2 5"
        />
        <text className={`font-display ${forest ? "fill-turmeric" : "fill-forest-deep"}`} fontSize="15" fontWeight="800" letterSpacing="1">
          <textPath href="#dosa-badge-ring" textLength="470" lengthAdjust="spacing">
            {ring}
          </textPath>
        </text>
      </svg>
      <p aria-hidden className={`absolute inset-0 grid place-items-center text-center font-display leading-none font-extrabold ${forest ? "text-white" : "text-forest-deep"}`}>
        <span>
          <span className="block text-[0.7em] tracking-widest uppercase">{night.day}s</span>
          <span className="mt-1 block text-[1.15em]">Dosa</span>
        </span>
      </p>
      <span className="sr-only">
        {night.note} every {night.day}, {night.display}
      </span>
    </div>
  );
}
