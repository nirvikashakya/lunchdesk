import { STATUS_LABELS as ORDER_STATUS_LABELS } from "./labels";
import { APP_TODAY, meals } from "./mock-data";
import type { CalendarCell, CalendarDay, CalendarStatus, Meal, OrderStatus } from "./types";

export const STATUS_LABELS: Record<CalendarStatus, string> = { ...ORDER_STATUS_LABELS, nomenu: "No menu" };

export const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;

const NOVEMBER_2026_MEALS: Record<number, string> = {
  2: "Dal bhat set",
  3: "Veg momo",
  4: "Chicken curry",
  5: "Veg thali",
  6: "Khichdi set",
  9: "Dal bhat set",
  10: "Veg momo",
  11: "Chicken curry",
  12: "Veg thali",
  13: "Khichdi set",
  16: "Dal bhat set",
  17: "Veg momo",
  18: "Chicken curry",
  19: "Veg thali",
  20: "Khichdi set",
  23: "Dal bhat set",
  24: "Veg momo",
  25: "Chicken curry",
  26: "Veg thali",
  27: "Khichdi set",
  30: "Dal bhat set",
};

const NOVEMBER_2026_STATUSES: Record<number, OrderStatus> = {
  2: "collected",
  3: "collected",
  4: "collected",
  5: "collected",
  6: "collected",
  9: "collected",
  10: "missed",
  11: "collected",
  12: "cancelled",
  13: "collected",
  16: "collected",
  17: "missed",
  18: "collected",
  19: "charged",
  20: "collected",
  23: "collected",
  24: "collected",
  25: "collected",
  26: "collected",
  27: "collected",
  30: "ordered",
};

const FALLBACK_STATUSES: OrderStatus[] = [
  "collected",
  "ordered",
  "charged",
  "missed",
  "cancelled",
];

function pad(value: number): string {
  return String(value).padStart(2, "0");
}

export function toIsoDate(year: number, monthIndex: number, day: number): string {
  return `${year}-${pad(monthIndex + 1)}-${pad(day)}`;
}

export function formatFullDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function getMealByName(name: string | null): Meal | null {
  if (!name) return null;
  return meals.find((meal) => meal.name === name) ?? null;
}

function isWeekend(date: Date): boolean {
  const day = date.getDay();
  return day === 0 || day === 6;
}

function isSameDay(first: Date, second: Date): boolean {
  return (
    first.getFullYear() === second.getFullYear() &&
    first.getMonth() === second.getMonth() &&
    first.getDate() === second.getDate()
  );
}

export function buildCalendarCells(
  year: number,
  monthIndex: number,
  today: Date = APP_TODAY,
): CalendarCell[] {
  const firstOfMonth = new Date(year, monthIndex, 1);
  const leadingBlanks = (firstOfMonth.getDay() + 6) % 7;
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const isFixedMonth = year === 2026 && monthIndex === 10;
  const cells: CalendarCell[] = [];

  for (let index = 0; index < leadingBlanks; index += 1) {
    cells.push({ kind: "empty", key: `empty-${year}-${monthIndex}-${index}` });
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const date = new Date(year, monthIndex, day);
    const weekend = isWeekend(date);
    let mealName: string | null = null;
    let status: CalendarStatus = "nomenu";

    if (!weekend) {
      if (isFixedMonth) {
        mealName = NOVEMBER_2026_MEALS[day] ?? null;
        status = NOVEMBER_2026_STATUSES[day] ?? "ordered";
      } else {
        mealName = meals[(day - 1) % meals.length].name;
        status = FALLBACK_STATUSES[(day - 1) % FALLBACK_STATUSES.length];
      }
    }

    const calendarDay: CalendarDay = {
      date: toIsoDate(year, monthIndex, day),
      day,
      meal: getMealByName(mealName),
      status,
      isWeekend: weekend,
      isToday: isSameDay(date, today),
    };

    cells.push({ kind: "day", key: calendarDay.date, ...calendarDay });
  }

  return cells;
}

