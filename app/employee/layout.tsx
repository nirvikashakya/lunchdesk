"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Sidebar } from "@/components/Sidebar";
import { employee } from "@/lib/mock-data";

const pageTitles: Record<string, string> = {
  "/employee/dashboard": "Dashboard",
  "/employee/calendar": "Meal Calendar",
  "/employee/qr": "My QR",
  "/employee/orders": "Order History",
  "/employee/balance": "Balance",
  "/employee/notifications": "Notifications",
};

const pageDescriptions: Record<string, string> = {
  "/employee/dashboard": "Your meals, balance and cutoff time in one place.",
  "/employee/calendar": "Pick a day to order, change or cancel your meal.",
  "/employee/qr": "Show this code to collect your meal.",
  "/employee/orders": "Every meal you have ordered.",
  "/employee/balance": "Your meal balance, deposits and spending in one place.",
  "/employee/notifications": "Updates about your orders and balance.",
};

export default function EmployeeLayout({ children }: Readonly<{ children: ReactNode }>) {
  const pathname = usePathname();
  const title = pageTitles[pathname] ?? "Workspace";
  const description = pageDescriptions[pathname];

  return (
    <div className="app">
      <Sidebar />
      <main className="main">
        <header className="page-head">
          <div>
            <h1>{title}</h1>
            {description ? <p>{description}</p> : null}
          </div>
          <div className="top-user">{employee.name}</div>
        </header>
        {children}
      </main>
    </div>
  );
}
