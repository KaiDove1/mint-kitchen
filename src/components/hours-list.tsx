"use client";

import { business } from "@/data/business";
import { useTodayIndex } from "./open-status";

export function HoursList({ tone = "light" }: { tone?: "light" | "dark" }) {
  const today = useTodayIndex();
  const dark = tone === "dark";

  return (
    <div>
      <dl className="divide-y divide-current/10">
        {business.hours.map((h) => {
          const isToday = h.dayIndex === today;
          return (
            <div
              key={h.day}
              className={`flex items-baseline justify-between gap-4 py-2.5 ${isToday ? "font-bold" : ""}`}
            >
              <dt>
                {h.day}
                {h.note ? (
                  <span
                    className={`ml-2 rounded-full px-2 py-0.5 text-xs font-bold ${
                      dark ? "bg-turmeric text-forest-deep" : "bg-turmeric-soft text-forest-deep"
                    }`}
                  >
                    {h.note}
                  </span>
                ) : null}
                {isToday ? <span className="sr-only"> (today)</span> : null}
              </dt>
              <dd className="tabular-nums">{h.display}</dd>
            </div>
          );
        })}
      </dl>
      <p className={`mt-2 text-sm ${dark ? "text-white/70" : "text-muted"}`}>{business.closedNote}</p>
    </div>
  );
}
