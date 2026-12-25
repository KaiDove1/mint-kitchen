"use client";

import { useEffect, useId, useRef, useState } from "react";
import { orderOptions } from "@/data/business";
import { OpenStatus } from "./open-status";
import { ArrowIcon, BagIcon, ChevronDownIcon, ScooterIcon } from "./ui/icons";

/** "Order now" in the header: a dropdown with all three ways to order and the open status. */
export function OrderMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();

  // Close on Escape and on clicks outside the menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-forest px-6 font-semibold text-white transition-colors hover:bg-forest-deep"
      >
        <BagIcon />
        Order now
        <ChevronDownIcon className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open ? (
        <div
          id={id}
          className="absolute top-full right-0 z-50 mt-2 w-80 overflow-hidden rounded-2xl bg-white shadow-[0_20px_50px_-15px_rgba(12,58,29,0.35)] ring-1 ring-line"
        >
          <p className="border-b border-line px-4 py-3 font-display font-bold text-forest-deep">
            How would you like it?
          </p>
          <ul className="divide-y divide-line">
            {orderOptions.map((o) => (
              <li key={o.id}>
                <a
                  href={o.href}
                  className="group flex min-h-14 items-center gap-3 px-4 py-2.5 transition-colors hover:bg-lime-soft"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-forest text-white">
                    {o.id === "delivery" ? <ScooterIcon /> : <BagIcon />}
                  </span>
                  <span className="flex-1">
                    <span className="block font-semibold text-forest-deep">{o.label}</span>
                    <span className="block text-sm text-muted">through {o.via}</span>
                  </span>
                  <ArrowIcon className="text-forest transition-transform group-hover:translate-x-1" />
                </a>
              </li>
            ))}
          </ul>
          <div className="border-t border-line bg-cream px-4 py-3">
            <OpenStatus />
          </div>
        </div>
      ) : null}
    </div>
  );
}
