import CalendarGrid from "@/components/CalendarGrid";
import { weeklyPlan, nextWeekPlan } from "@/lib/data";

export const metadata = {
  title: "Calendar — MealMe",
};

export default function CalendarPage() {
  return (
    <div className="min-h-screen" style={{ background: "var(--cream)" }}>
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-8 animate-fade-up">
          <h1
            className="font-display text-4xl font-bold"
            style={{ color: "var(--green)" }}
          >
            Lunch Calendar
          </h1>
          <p className="mt-2 text-base" style={{ color: "var(--stone)" }}>
            Your weekly lunch plan at a glance. Click any meal to see the full
            recipe.
          </p>
        </div>

        {/* Weekly strip — this week */}
        <div className="mb-10 animate-fade-up delay-1">
          <h2
            className="font-display text-xl font-semibold mb-4"
            style={{ color: "var(--charcoal)" }}
          >
            This Week
          </h2>
          <div className="grid grid-cols-5 gap-3">
            {weeklyPlan.map((plan) => {
              const date = new Date(plan.date + "T12:00:00");
              const dayNames = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
              return (
                <div
                  key={plan.date}
                  className="card p-4"
                >
                  <p
                    className="text-xs font-semibold uppercase tracking-wide mb-1"
                    style={{ color: "var(--stone)" }}
                  >
                    {dayNames[date.getDay()]}
                  </p>
                  <p
                    className="text-lg font-bold font-display mb-3"
                    style={{ color: "var(--green)" }}
                  >
                    {date.getDate()}
                  </p>

                  <StatusChip status={plan.status} />
                </div>
              );
            })}
          </div>
        </div>

        {/* Full calendar */}
        <div className="animate-fade-up delay-2">
          <CalendarGrid currentPlan={weeklyPlan} nextPlan={nextWeekPlan} />
        </div>
      </div>
    </div>
  );
}

function StatusChip({ status }: { status: string }) {
  const map: Record<string, { bg: string; color: string; label: string }> = {
    completed: { bg: "var(--green-pale)", color: "var(--green)", label: "✓ Done" },
    accepted:  { bg: "#dbeafe", color: "#1d4ed8", label: "Confirmed" },
    suggested: { bg: "#fef9c3", color: "#a16207", label: "Pending" },
    rejected:  { bg: "#fee2e2", color: "#b91c1c", label: "Skipped" },
  };
  const s = map[status] ?? map.suggested;
  return (
    <span
      className="text-xs font-semibold px-2 py-0.5 rounded-full"
      style={{ background: s.bg, color: s.color }}
    >
      {s.label}
    </span>
  );
}
