const TIME_ZONE = "Asia/Kathmandu";
const CUTOFF_HOUR = 10;
const MAX_ADVANCE_DAYS = 7;

function kathmanduDateTime(now: Date) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const value = (type: string) => parts.find((part) => part.type === type)?.value ?? "00";

  return {
    date: `${value("year")}-${value("month")}-${value("day")}`,
    hour: Number(value("hour")),
  };
}

function addDays(isoDate: string, days: number): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

export function isBeforeCutoff(isoDate: string, now = new Date()): boolean {
  const current = kathmanduDateTime(now);
  return isoDate > current.date || (isoDate === current.date && current.hour < CUTOFF_HOUR);
}

export function canOrderOn(isoDate: string, now = new Date()): boolean {
  const current = kathmanduDateTime(now);
  const weekday = new Date(`${isoDate}T00:00:00Z`).getUTCDay();
  const isWeekend = weekday === 0 || weekday === 6;

  return (
    !isWeekend &&
    isoDate >= current.date &&
    isoDate <= addDays(current.date, MAX_ADVANCE_DAYS) &&
    isBeforeCutoff(isoDate, now)
  );
}
