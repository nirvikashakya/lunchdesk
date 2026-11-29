import type { Metadata } from "next";
import { AppShell } from "@/components/AppShell";
import { QrCountdown } from "@/components/QrCountdown";
import { qrMeal } from "@/lib/mock-data";

export const metadata: Metadata = { title: "My QR" };

export default function QrPage() {
  return (
    <AppShell title="My QR" description="Show this code to collect your meal.">
      <div className="card qr-card">
        <h2>{qrMeal}</h2>
        <p className="sub-title">Today · 12:30 PM pickup</p>
        <QrCountdown />
        <p className="note">
          Each code is valid for 1 minute. Show it to the admin at the counter.
        </p>
      </div>
    </AppShell>
  );
}
