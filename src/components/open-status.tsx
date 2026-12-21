"use client";

import { useSyncExternalStore } from "react";
import { business, type OpeningHours } from "@/data/business";

type Status = { open: boolean; label: string };

function nowInRestaurantTz() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: business.timeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const dayIndex = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { dayIndex, minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

/** "17:30" → "5:30 pm", "12:00" → "12 pm" */
const formatTime = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}${m ? `:${String(m).padStart(2, "0")}` : ""} ${h < 12 ? "am" : "pm"}`;
};

export function getStatus(hours: readonly OpeningHours[]): Status {
  const { dayIndex, minutes } = nowInRestaurantTz();
  const today = hours.find((h) => h.dayIndex === dayIndex);

  if (today && minutes >= toMinutes(today.opens) && minutes < toMinutes(today.closes)) {
    return { open: true, label: `Open now · until ${formatTime(today.closes)}` };
  }
  if (today && minutes < toMinutes(today.opens)) {
    return { open: false, label: `Opens today at ${formatTime(today.opens)}` };
  }
  for (let i = 1; i <= 7; i++) {
    const next = hours.find((h) => h.dayIndex === (dayIndex + i) % 7);
    if (next) {
      const when = i === 1 ? "tomorrow" : next.day;
      return { open: false, label: `Closed · opens ${when} at ${formatTime(next.opens)}` };
    }
  }
  return { open: false, label: "Closed" };
}

// The "store" is the clock: re-check every minute. The server snapshot is null, so the static
// HTML never contains a stale open/closed status; the client fills it in after hydration.
const subscribeToClock = (onChange: () => void) => {
  const id = setInterval(onChange, 60_000);
  return () => clearInterval(id);
};
const serverSnapshot = () => null;

/** Live "open now" pill. */
export function OpenStatus({ className = "" }: { className?: string }) {
  // Snapshot is a string so React can compare it by value between renders.
  const snapshot = useSyncExternalStore(
    subscribeToClock,
    () => JSON.stringify(getStatus(business.hours)),
    serverSnapshot,
  );
  const status: Status | null = snapshot ? JSON.parse(snapshot) : null;

  if (!status) return <span className={`inline-block h-8 ${className}`} aria-hidden />;

  return (
    <span
      className={`inline-flex h-8 items-center gap-2 rounded-full px-3 text-sm font-semibold ${
        status.open ? "bg-lime-soft text-forest-deep" : "bg-white text-muted ring-1 ring-line"
      } ${className}`}
    >
      <span
        aria-hidden
        className={`size-2 rounded-full ${status.open ? "bg-forest animate-pulse" : "bg-muted/50"}`}
      />
      {status.label}
    </span>
  );
}

/** Highlights today's row in the hours list, after hydration. */
export function useTodayIndex(): number | null {
  return useSyncExternalStore(subscribeToClock, () => nowInRestaurantTz().dayIndex, serverSnapshot);
}
