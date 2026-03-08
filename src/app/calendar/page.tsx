import CalendarGrid from "@/components/CalendarGrid";
import { CURRENT_WEEK_PLAN } from "@/lib/data";

export const metadata = { title: "Calendar — MealMe" };

export default function CalendarPage() {
  return (
    <div
      className="page-container"
      style={{ padding: "clamp(1.5rem, 4vw, 3rem) clamp(1rem, 4vw, 2.5rem)" }}
    >
      {/* Header */}
      <div className="animate-fade-up-1" style={{ marginBottom: 36 }}>
        <p
          style={{
            fontSize: "0.78rem",
            fontWeight: 600,
            color: "var(--terra)",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            marginBottom: 6,
          }}
        >
          Meal Plan
        </p>
        <h1 style={{ fontFamily: "var(--font-display)", margin: "0 0 10px" }}>
          Your Lunch Calendar
        </h1>
        <p style={{ color: "var(--warm-grey)", maxWidth: 460, margin: 0 }}>
          Your approved weekly lunch meals, organised by day. Tap any meal to
          see ingredients and instructions.
        </p>
      </div>

      {/* Legend */}
      <div
        className="animate-fade-up-2"
        style={{
          display: "flex",
          gap: 16,
          flexWrap: "wrap",
          marginBottom: 28,
          padding: "12px 16px",
          background: "var(--surface)",
          borderRadius: 12,
          border: "1px solid var(--border)",
        }}
      >
        {[
          { label: "Today", color: "var(--forest)", bg: "var(--forest-lt)" },
          { label: "Accepted", color: "var(--forest)", bg: "var(--forest-lt)" },
          {
            label: "Pending",
            color: "var(--warm-grey)",
            bg: "var(--cream-dark)",
          },
          { label: "Skipped", color: "var(--warm-grey)", bg: "transparent" },
        ].map(({ label, color, bg }) => (
          <div
            key={label}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              fontSize: "0.78rem",
            }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: 3,
                background: bg,
                border: `1.5px solid ${color}`,
                display: "inline-block",
              }}
            />
            <span style={{ color: "var(--warm-grey)" }}>{label}</span>
          </div>
        ))}
      </div>

      {/* Calendar */}
      <div className="animate-fade-up-3">
        <CalendarGrid weeks={[CURRENT_WEEK_PLAN]} />
      </div>

      {/* Nutrition summary */}
      <div
        className="animate-fade-up-4"
        style={{
          marginTop: 36,
          background: "var(--surface)",
          borderRadius: 16,
          border: "1px solid var(--border)",
          padding: "20px 24px",
          boxShadow: "var(--shadow-sm)",
        }}
      >
        <h3
          style={{
            fontFamily: "var(--font-display)",
            margin: "0 0 16px",
            fontSize: "1.1rem",
          }}
        >
          Weekly Nutrition Snapshot
        </h3>
        <p
          style={{ color: "var(--warm-grey)", fontSize: "0.85rem", margin: 0 }}
        >
          Nutritional totals and averages across your planned lunches will
          appear here once your week is confirmed.
        </p>
      </div>
    </div>
  );
}
