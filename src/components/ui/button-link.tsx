import Link from "next/link";
import type { ComponentProps } from "react";

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-base font-semibold transition-colors duration-150";

const variants = {
  primary: "bg-forest text-white hover:bg-forest-deep",
  accent: "bg-lime text-forest-deep hover:bg-[#9fc12a]",
  outline: "border-2 border-forest text-forest hover:bg-forest hover:text-white",
  light: "bg-white text-forest-deep hover:bg-lime-soft",
} as const;

type Props = ComponentProps<typeof Link> & {
  variant?: keyof typeof variants;
};

export function ButtonLink({ variant = "primary", className = "", ...props }: Props) {
  return <Link className={`${base} ${variants[variant]} ${className}`} {...props} />;
}
