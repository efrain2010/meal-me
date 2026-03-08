"use client";

import { useState } from "react";
import Link from "next/link";
import type { Meal } from "@/lib/types";

interface NotificationBannerProps {
  meals: Meal[];
}

export default function NotificationBanner({ meals }: NotificationBannerProps) {
  const [dismissed, setDismissed] = useState(false);
  const [accepted, setAccepted] = useState(false);

  if (dismissed) return null;

  if (accepted) {
    return (
      <div
        className="rounded-2xl px-6 py-4 flex items-center gap-3 animate-slide-down"
        style={{ background: "var(--green-pale)", border: "1px solid var(--green-light)" }}
      >
        <span className="text-xl">✅</span>
        <p className="text-sm font-medium" style={{ color: "var(--green)" }}>
          Your lunch plan for this week is confirmed! Check the{" "}
          <Link href="/calendar" className="underline underline-offset-2">
            calendar
          </Link>{" "}
          to see it.
        </p>
        <button
          onClick={() => setDismissed(true)}
          className="ml-auto text-lg opacity-50 hover:opacity-100 transition-opacity"
          aria-label="Dismiss"
        >
          ×
        </button>
      </div>
    );
  }

  return (
    <div
      className="rounded-2xl overflow-hidden animate-slide-down"
      style={{ border: "1px solid var(--terracotta-light)" }}
    >
      {/* Top bar */}
      <div
        className="px-6 py-3 flex items-center justify-between"
        style={{ background: "var(--terracotta)", color: "#fff" }}
      >
        <div className="flex items-center gap-2">
          <span className="text-lg">🔔</span>
          <span className="text-sm font-semibold">Lunch Plan Ready</span>
        </div>
        <button
          onClick={() => setDismissed(true)}
          className="text-lg opacity-70 hover:opacity-100 transition-opacity"
          aria-label="Dismiss notification"
        >
          ×
        </button>
      </div>

      {/* Body */}
      <div className="px-6 py-4" style={{ background: "#fff" }}>
        <p className="text-sm mb-4" style={{ color: "var(--stone)" }}>
          Your personalised lunch plan for next week is ready. Here&apos;s a
          preview — approve it to lock it into your calendar.
        </p>

        {/* Meal chips */}
        <div className="flex flex-wrap gap-2 mb-4">
          {meals.slice(0, 5).map((meal) => (
            <span
              key={meal.id}
              className="text-sm px-3 py-1.5 rounded-full flex items-center gap-1.5 font-medium"
              style={{ background: "var(--cream-dark)", color: "var(--charcoal)" }}
            >
              {meal.emoji} {meal.name}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setAccepted(true)}
            className="px-5 py-2 text-sm font-semibold rounded-xl transition-colors"
            style={{ background: "var(--green)", color: "#fff" }}
          >
            Accept Plan ✓
          </button>
          <Link
            href="/calendar"
            className="px-5 py-2 text-sm font-medium rounded-xl transition-colors"
            style={{ background: "var(--cream-dark)", color: "var(--charcoal)" }}
          >
            Review & Edit
          </Link>
        </div>
      </div>
    </div>
  );
}
