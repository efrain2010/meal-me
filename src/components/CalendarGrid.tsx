"use client";

import { useState } from "react";
import Link from "next/link";
import type { WeekPlan } from "@/lib/types";
import { getMealById } from "@/lib/data";

interface CalendarGridProps {
  weeks: WeekPlan[];
}

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

function isToday(iso: string): boolean {
  const today = new Date().toISOString().split("T")[0];
  return iso === today;
}

export default function CalendarGrid({ weeks }: CalendarGridProps) {
  const [activeWeek, setActiveWeek] = useState(0);
  const week = weeks[activeWeek];

  return (
    <div>
      {/* Week selector */}
      {weeks.length > 1 && (
        <div
          style={{
            display: "flex",
            gap: 8,
            marginBottom: 20,
            flexWrap: "wrap",
          }}
        >
          {weeks.map((w, i) => (
            <button
              key={w.weekStart}
              onClick={() => setActiveWeek(i)}
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.82rem",
                fontWeight: activeWeek === i ? 600 : 400,
                padding: "6px 16px",
                borderRadius: 20,
                border: "1px solid var(--border)",
                background:
                  activeWeek === i ? "var(--forest)" : "var(--surface)",
                color: activeWeek === i ? "#fff" : "var(--charcoal)",
                cursor: "pointer",
                transition: "all 0.18s ease",
              }}
            >
              Week of {formatDate(w.weekStart)}
            </button>
          ))}
        </div>
      )}

      {/* Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(5, 1fr)",
          gap: 12,
        }}
      >
        {week.days.map((day, i) => {
          const meal = day.lunchMealId ? getMealById(day.lunchMealId) : null;
          const today = isToday(day.date);

          return (
            <div
              key={day.date}
              className="card"
              style={{
                padding: 14,
                minHeight: 160,
                display: "flex",
                flexDirection: "column",
                gap: 8,
                border: today
                  ? "2px solid var(--forest)"
                  : "1px solid var(--border)",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Day header */}
              <div>
                <p
                  style={{
                    fontSize: "0.68rem",
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: today ? "var(--forest)" : "var(--warm-grey)",
                    margin: 0,
                  }}
                >
                  {WEEKDAYS[i]}
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.1rem",
                    fontWeight: 600,
                    margin: "2px 0 0",
                    color: today ? "var(--forest)" : "var(--charcoal)",
                  }}
                >
                  {formatDate(day.date)}
                </p>
              </div>

              {today && (
                <div
                  style={{
                    position: "absolute",
                    top: 10,
                    right: 10,
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: "var(--forest)",
                  }}
                  className="animate-pulse-soft"
                />
              )}

              {/* Meal */}
              {day.skipped ? (
                <div
                  style={{
                    flex: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "0.78rem",
                    color: "var(--warm-grey)",
                    fontStyle: "italic",
                  }}
                >
                  Skipped
                </div>
              ) : meal ? (
                <Link
                  href={`/meal/${meal.id}`}
                  style={{
                    textDecoration: "none",
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    gap: 6,
                  }}
                >
                  {/* Meal image thumbnail */}
                  <div
                    style={{
                      height: 60,
                      borderRadius: 8,
                      overflow: "hidden",
                      background: "var(--cream-dark)",
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={meal.image}
                      alt={meal.name}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  </div>
                  <p
                    style={{
                      fontSize: "0.8rem",
                      fontWeight: 500,
                      color: "var(--charcoal)",
                      margin: 0,
                      lineHeight: 1.35,
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}
                  >
                    {meal.name}
                  </p>
                  <p
                    style={{
                      fontSize: "0.7rem",
                      color: "var(--warm-grey)",
                      margin: 0,
                    }}
                  >
                    {meal.nutrition.calories} kcal
                  </p>
                </Link>
              ) : (
                <div
                  style={{
                    flex: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "0.78rem",
                    color: "var(--warm-grey-lt)",
                    border: "1.5px dashed var(--border)",
                    borderRadius: 10,
                    minHeight: 80,
                  }}
                >
                  + Add meal
                </div>
              )}

              {/* Status badge */}
              {day.accepted && (
                <span
                  style={{
                    fontSize: "0.65rem",
                    fontWeight: 600,
                    background: "var(--forest-lt)",
                    color: "var(--forest)",
                    borderRadius: 20,
                    padding: "2px 8px",
                    alignSelf: "flex-start",
                  }}
                >
                  ✓ Accepted
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
