import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import "./globals.css";

export const metadata: Metadata = {
  title: "MealMe — Your Personal Lunch Planner",
  description:
    "Smart meal prep suggestions tailored to your taste. Approve your weekly lunch plan, track ingredients, and eat better every day.",
  keywords: [
    "meal prep",
    "lunch planner",
    "healthy eating",
    "meal suggestions",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <Navigation />
        <main
          style={{ paddingTop: "var(--nav-height)" }}
          className="min-h-screen"
        >
          {children}
        </main>
      </body>
    </html>
  );
}
