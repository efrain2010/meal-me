"use client";

import { useState } from "react";
import Link from "next/link";
import type { WeekPlan } from "@/lib/types";
import { getMealById } from "@/lib/data";

interface NotificationBannerProps {
  plan: WeekPlan;
}

const DAY_NAMES = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

export default function NotificationBanner({ plan }: NotificationBannerProps) {
  const [dismissed, setDismissed] = useState(false);
  const [accepted, setAccepted] = useState(false);

  if (dismissed || accepted) return null;

  const pendingDays = plan.days.filter(
    (d) => !d.accepted && !d.skipped && d.lunchMealId,
  );

  if (pendingDays.length === 0 || !plan.notificationSent) return null;

  return (
    <div
      className="animate-slide-in-right"
      style={{
        background:
          "linear-gradient(135deg, var(--forest) 0%, var(--forest-mid) 100%)",
        borderRadius: 16,
        padding: "20px 24px",
        marginBottom: 32,
        color: "#fff",
        position: "relative",
        overflow: "hidden",
        boxShadow: "var(--shadow-lg)",
        animation: "fade-up 0.5s ease both",
      }}
    >
      {/* Decorative circle */}
      <div
        style={{
          position: "absolute",
          top: -40,
          right: -40,
          width: 180,
          height: 180,
          borderRadius: "50%",
          background: "rgba(255,255,255,0.06)",
          pointerEvents: "none",
        }}
      />

      <div style={{ position: "relative" }}>
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            marginBottom: 12,
          }}
        >
          <div>
            <p
              style={{
                fontSize: "0.72rem",
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                opacity: 0.7,
                marginBottom: 4,
              }}
            >
              🔔 Weekly Plan Ready
            </p>
            <h3
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.3rem",
                fontWeight: 600,
                margin: 0,
              }}
            >
              Your lunch plan for the week is ready!
            </h3>
          </div>
          <button
            onClick={() => setDismissed(true)}
            style={{
              background: "rgba(255,255,255,0.15)",
              border: "none",
              borderRadius: 8,
              color: "#fff",
              cursor: "pointer",
              width: 28,
              height: 28,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 14,
              flexShrink: 0,
            }}
            aria-label="Dismiss notification"
          >
            ✕
          </button>
        </div>

        {/* Meal pills */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 8,
            marginBottom: 16,
          }}
        >
          {pendingDays.map((day, i) => {
            const meal = getMealById(day.lunchMealId!);
            return (
              <div
                key={day.date}
                style={{
                  background: "rgba(255,255,255,0.12)",
                  borderRadius: 10,
                  padding: "6px 12px",
                  fontSize: "0.78rem",
                }}
              >
                <span style={{ opacity: 0.7 }}>{DAY_NAMES[i]}: </span>
                <span style={{ fontWeight: 500 }}>{meal?.name ?? "—"}</span>
              </div>
            );
          })}
        </div>

        {/* Actions */}
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button
            onClick={() => setAccepted(true)}
            style={{
              background: "#fff",
              color: "var(--forest)",
              border: "none",
              borderRadius: 10,
              padding: "9px 22px",
              fontSize: "0.875rem",
              fontWeight: 600,
              cursor: "pointer",
              fontFamily: "var(--font-body)",
              transition: "opacity 0.15s",
            }}
          >
            ✓ Accept Plan
          </button>
          <Link
            href="/calendar"
            style={{
              background: "rgba(255,255,255,0.15)",
              color: "#fff",
              borderRadius: 10,
              padding: "9px 22px",
              fontSize: "0.875rem",
              fontWeight: 500,
              textDecoration: "none",
              display: "inline-block",
              transition: "background 0.15s",
            }}
          >
            View & Edit
          </Link>
        </div>
      </div>
    </div>
  );
}
