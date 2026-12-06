"use client";

import { useEffect, useState } from "react";

const KEY = "bun-theory-notice";

/** Says what the browser keeps. There is no tracking, so this is a notice rather than a consent wall. */
export function CookieNotice() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(KEY) !== "1") setOpen(true);
    } catch {
      /* storage blocked: stay hidden */
    }
  }, []);

  if (!open) return null;

  return (
    <div
      role="region"
      aria-label="Storage notice"
      className="fixed inset-x-3 bottom-3 z-50 flex flex-col gap-4 rounded-2xl bg-cream p-4 text-ink shadow-2xl sm:flex-row sm:items-center sm:justify-between md:inset-x-auto md:bottom-6 md:right-6 md:max-w-md"
    >
      <p className="text-sm leading-relaxed">
        We save your cart, recent orders and delivery details in this browser so they are there next time. The only cookie we set is the kitchen team's login. We don't use tracking.
      </p>
      <button
        type="button"
        onClick={() => {
          try {
            localStorage.setItem(KEY, "1");
          } catch {
            /* ignore */
          }
          setOpen(false);
        }}
        className="shrink-0 rounded-full bg-fire px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-ink hover:opacity-90"
      >
        OK
      </button>
    </div>
  );
}
