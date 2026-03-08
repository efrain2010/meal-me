"use client";

import { useState } from "react";
import Link from "next/link";
import type { MealPlan } from "@/lib/types";
import { getMealById } from "@/lib/data";

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function statusColor(status: MealPlan["status"]) {
  switch (status) {
    case "completed": return { bg: "var(--green-pale)", dot: "var(--green)" };
    case "accepted":  return { bg: "#dbeafe", dot: "#1d4ed8" };
    case "suggested": return { bg: "#fef9c3", dot: "#a16207" };
    case "rejected":  return { bg: "#fee2e2", dot: "#b91c1c" };
  }
}

function statusLabel(status: MealPlan["status"]) {
  switch (status) {
    case "completed": return "✓ Done";
    case "accepted":  return "Confirmed";
    case "suggested": return "Pending";
    case "rejected":  return "Skipped";
  }
}

interface CalendarGridProps {
  currentPlan: MealPlan[];
  nextPlan: MealPlan[];
}

export default function CalendarGrid({ currentPlan, nextPlan }: CalendarGridProps) {
  const today = new Date();
  const [month, setMonth] = useState(today.getMonth());
  const [year, setYear] = useState(today.getFullYear());

  const allPlan = [...currentPlan, ...nextPlan];

  // Build month grid
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const startDow = (firstDay.getDay() + 6) % 7; // Mon=0
  const totalCells = startDow + lastDay.getDate();
  const rows = Math.ceil(totalCells / 7);

  function planForDate(date: Date): MealPlan | undefined {
    const iso = date.toISOString().split("T")[0];
    return allPlan.find((p) => p.date === iso);
  }

  function prevMonth() {
    if (month === 0) { setMonth(11); setYear(y => y - 1); }
    else setMonth(m => m - 1);
  }

  function nextMonth() {
    if (month === 11) { setMonth(0); setYear(y => y + 1); }
    else setMonth(m => m + 1);
  }

  return (
    <div className="card overflow-hidden">
      {/* Header */}
      <div
        className="px-6 py-4 flex items-center justify-between"
        style={{ background: "var(--cream-dark)", borderBottom: "1px solid var(--stone-light)" }}
      >
        <h2 className="font-display font-semibold text-xl" style={{ color: "var(--green)" }}>
          {MONTHS[month]} {year}
        </h2>
        <div className="flex gap-2">
          <button
            onClick={prevMonth}
            className="w-8 h-8 rounded-full flex items-center justify-center transition-colors hover:opacity-70"
            style={{ background: "var(--stone-light)" }}
            aria-label="Previous month"
          >
            ‹
          </button>
          <button
            onClick={nextMonth}
            className="w-8 h-8 rounded-full flex items-center justify-center transition-colors hover:opacity-70"
            style={{ background: "var(--stone-light)" }}
            aria-label="Next month"
          >
            ›
          </button>
        </div>
      </div>

      {/* Day headers */}
      <div className="grid grid-cols-7 border-b" style={{ borderColor: "var(--stone-light)" }}>
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
          <div
            key={d}
            className="py-2 text-center text-xs font-semibold tracking-wide"
            style={{ color: WEEKDAYS.includes(d) ? "var(--green)" : "var(--stone)" }}
          >
            {d}
          </div>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-7">
        {Array.from({ length: rows * 7 }, (_, i) => {
          const dayNum = i - startDow + 1;
          if (dayNum < 1 || dayNum > lastDay.getDate()) {
            return <div key={i} className="aspect-square p-1" />;
          }

          const date = new Date(year, month, dayNum);
          const plan = planForDate(date);
          const meal = plan ? getMealById(plan.mealId) : undefined;
          const isToday =
            date.toDateString() === today.toDateString();
          const isWeekend = date.getDay() === 0 || date.getDay() === 6;

          const colors = plan ? statusColor(plan.status) : null;

          return (
            <div
              key={i}
              className={`min-h-[72px] p-1.5 border-b border-r text-xs transition-colors`}
              style={{
                borderColor: "var(--stone-light)",
                background: isToday ? "rgba(27,67,50,0.04)" : "transparent",
              }}
            >
              <span
                className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-medium mb-1 ${
                  isToday ? "text-white" : isWeekend ? "opacity-40" : ""
                }`}
                style={
                  isToday
                    ? { background: "var(--green)" }
                    : { color: "var(--stone)" }
                }
              >
                {dayNum}
              </span>

              {meal && plan && colors && (
                <Link href={`/meal/${meal.id}`}>
                  <div
                    className="rounded-lg px-1.5 py-1 cursor-pointer hover:opacity-80 transition-opacity"
                    style={{ background: colors.bg }}
                  >
                    <div className="flex items-center gap-1 mb-0.5">
                      <span
                        className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ background: colors.dot }}
                      />
                      <span
                        className="text-[10px] font-semibold truncate"
                        style={{ color: colors.dot }}
                      >
                        {statusLabel(plan.status)}
                      </span>
                    </div>
                    <p
                      className="text-[11px] leading-tight truncate font-medium"
                      style={{ color: "var(--charcoal)" }}
                    >
                      {meal.emoji} {meal.name}
                    </p>
                  </div>
                </Link>
              )}
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div
        className="px-6 py-3 flex flex-wrap gap-4 text-xs"
        style={{ borderTop: "1px solid var(--stone-light)", color: "var(--stone)" }}
      >
        {(["completed", "accepted", "suggested", "rejected"] as MealPlan["status"][]).map(
          (s) => {
            const c = statusColor(s);
            return (
              <span key={s} className="flex items-center gap-1.5">
                <span
                  className="w-2.5 h-2.5 rounded-sm"
                  style={{ background: c.bg, border: `1px solid ${c.dot}` }}
                />
                {statusLabel(s)}
              </span>
            );
          }
        )}
      </div>
    </div>
  );
}
