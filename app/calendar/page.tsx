import type { Metadata } from "next";
import { AppShell } from "@/components/AppShell";
import { MealCalendar } from "@/components/MealCalendar";

export const metadata: Metadata = { title: "Meal Calendar" };

export default function CalendarPage() {
  return (
    <AppShell title="Meal Calendar" description="Pick a day to order, change or cancel your meal.">
      <MealCalendar />
    </AppShell>
  );
}
