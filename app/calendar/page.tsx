import type { Metadata } from "next";
import { MealCalendar } from "@/components/MealCalendar";

export const metadata: Metadata = { title: "Meal Calendar" };

export default function CalendarPage() {
  return <MealCalendar />;
}
