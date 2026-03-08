"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Dashboard" },
  { href: "/calendar", label: "Calendar" },
  { href: "/suggestions", label: "Suggestions" },
  { href: "/preferences", label: "Preferences" },
];

export default function Navigation() {
  const pathname = usePathname();

  return (
    <header
      className="sticky top-0 z-50 border-b"
      style={{
        background: "rgba(253,248,243,0.92)",
        backdropFilter: "blur(12px)",
        borderColor: "var(--stone-light)",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-2xl">🥗</span>
          <span
            className="text-xl font-semibold tracking-tight font-display"
            style={{ color: "var(--green)" }}
          >
            MealMe
          </span>
        </Link>

        {/* Nav links */}
        <nav className="hidden sm:flex items-center gap-1">
          {links.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className="px-4 py-2 rounded-full text-sm font-medium transition-colors"
                style={{
                  background: active ? "var(--green)" : "transparent",
                  color: active ? "#fff" : "var(--stone)",
                }}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile nav */}
        <nav className="flex sm:hidden items-center gap-1 overflow-x-auto">
          {links.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className="px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors"
                style={{
                  background: active ? "var(--green)" : "transparent",
                  color: active ? "#fff" : "var(--stone)",
                }}
              >
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
