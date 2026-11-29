"use client";

import { useMemo, useState } from "react";
import { AppShell } from "./AppShell";
import {
  STATUS_LABELS,
  WEEKDAYS,
  buildCalendarCells,
  formatFullDate,
  getMealByName,
} from "@/lib/calendar";
import { APP_TODAY, meals } from "@/lib/mock-data";
import { canOrderOn, isBeforeCutoff } from "@/lib/business-rules";
import type { CalendarCell, OrderStatus } from "@/lib/types";

type DayOverride = {
  meal: string;
  status: OrderStatus;
};

type DayCell = Extract<CalendarCell, { kind: "day" }>;

function formatMonth(date: Date): string {
  return date.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
}

export function MealCalendar() {
  const [viewDate, setViewDate] = useState(
    () => new Date(APP_TODAY.getFullYear(), APP_TODAY.getMonth(), 1),
  );
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedMealId, setSelectedMealId] = useState(meals[0].id);
  const [overrides, setOverrides] = useState<Record<string, DayOverride>>({});

  const baseCells = useMemo(
    () => buildCalendarCells(viewDate.getFullYear(), viewDate.getMonth(), APP_TODAY),
    [viewDate],
  );

  const cells = useMemo(
    () =>
      baseCells.map((cell) => {
        if (cell.kind !== "day") return cell;
        const override = overrides[cell.date];
        if (!override) return cell;

        return {
          ...cell,
          meal: getMealByName(override.meal),
          status: override.status,
        };
      }),
    [baseCells, overrides],
  );

  const selectedDay = cells.find(
    (cell): cell is DayCell => cell.kind === "day" && cell.date === selectedDate,
  );

  function selectDay(cell: DayCell) {
    if (cell.isWeekend) return;
    setSelectedDate(cell.date);
    setSelectedMealId(cell.meal?.id ?? meals[0].id);
  }

  function changeMonth(delta: number) {
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + delta, 1));
    setSelectedDate(null);
  }

  function goToToday() {
    setViewDate(new Date(APP_TODAY.getFullYear(), APP_TODAY.getMonth(), 1));
    setSelectedDate(null);
  }

  function saveOrder() {
    if (!selectedDay || !canOrderOn(selectedDay.date)) return;
    const meal = meals.find((item) => item.id === selectedMealId) ?? meals[0];

    setOverrides((previous) => ({
      ...previous,
      [selectedDay.date]: { meal: meal.name, status: "ordered" },
    }));
  }

  function cancelOrder() {
    if (!selectedDay || selectedDay.status !== "ordered") return;
    const mealName =
      overrides[selectedDay.date]?.meal ?? selectedDay.meal?.name ?? meals[0].name;

    setOverrides((previous) => ({
      ...previous,
      [selectedDay.date]: {
        meal: mealName,
        status: isBeforeCutoff(selectedDay.date) ? "cancelled" : "charged",
      },
    }));
  }

  const panelStatus = selectedDay
    ? selectedDay.isWeekend
      ? "No menu on weekends."
      : `${selectedDay.meal?.name ?? "No meal"} Â· ${STATUS_LABELS[selectedDay.status]}`
    : "Click a day to see its meal and status.";

  return (
    <AppShell
      title="Meal Calendar"
      description="Pick a day to order, change or cancel your meal."
    >
      <div className="cal-layout">
        <section className="card cal-card" aria-labelledby="calendar-heading">
          <div className="cal-toolbar">
            <h2 id="calendar-heading">{formatMonth(viewDate)}</h2>
            <div className="cal-nav">
              <button
                className="btn"
                type="button"
                onClick={() => changeMonth(-1)}
                aria-label="Previous month"
              >
                â€¹
              </button>
              <button className="btn btn-outline" type="button" onClick={goToToday}>
                Today
              </button>
              <button
                className="btn"
                type="button"
                onClick={() => changeMonth(1)}
                aria-label="Next month"
              >
                â€º
              </button>
            </div>
          </div>

          <div className="calendar-scroll">
            <div className="cal-grid cal-head" aria-hidden="true">
              {WEEKDAYS.map((day) => (
                <div key={day}>{day}</div>
              ))}
            </div>

            <div
              className="cal-grid"
              role="group"
              aria-label={`${formatMonth(viewDate)} meal days`}
            >
              {cells.map((cell) => {
                if (cell.kind === "empty") {
                  return <div className="cell empty" key={cell.key} aria-hidden="true" />;
                }

                const classes = ["cell"];
                if (cell.isWeekend) classes.push("weekend");
                if (cell.isToday) classes.push("today");
                if (cell.date === selectedDate) classes.push("selected");

                const description = cell.isWeekend
                  ? "No menu"
                  : `${cell.meal?.name ?? "No meal"} / ${STATUS_LABELS[cell.status]}`;

                return (
                  <button
                    key={cell.key}
                    type="button"
                    className={classes.join(" ")}
                    onClick={() => selectDay(cell)}
                    disabled={cell.isWeekend}
                    aria-pressed={cell.date === selectedDate}
                    aria-label={`${formatFullDate(cell.date)}: ${description}`}
                  >
                    <span className="num">{cell.day}</span>
                    <span className="meal">{cell.meal?.name ?? "\u00a0"}</span>
                    <span className={`st s-${cell.status}`}>
                      {STATUS_LABELS[cell.status]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <aside className="card side-panel" aria-live="polite">
          <h2>{selectedDay ? formatFullDate(selectedDay.date) : "Select a day"}</h2>
          <p className="sub-title">{panelStatus}</p>

          {selectedDay && !selectedDay.isWeekend ? (
            <div className="panel-body">
              <p className="field-title">Meal choices</p>
              {meals.map((meal) => (
                <label className="choice" key={meal.id}>
                  <input
                    type="radio"
                    name="meal"
                    value={meal.id}
                    checked={selectedMealId === meal.id}
                    onChange={() => setSelectedMealId(meal.id)}
                  />
                  {meal.name}
                </label>
              ))}
              <button
                className="btn btn-block"
                type="button"
                onClick={saveOrder}
                disabled={!canOrderOn(selectedDay.date)}
              >
                Save order
              </button>
              <button
                className="btn btn-block btn-outline"
                type="button"
                onClick={cancelOrder}
                disabled={selectedDay.status !== "ordered"}
              >
                Cancel order
              </button>
              <p className="note">
                Orders are available up to 7 days ahead. Cancel before 10:00 AM
                Asia/Kathmandu on the meal day for free; later cancellations are charged.
              </p>
            </div>
          ) : null}
        </aside>
      </div>
    </AppShell>
  );
}

