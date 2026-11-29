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

export default function EmployeeLayout({ children }: Readonly<{ children: ReactNode }>) {
  const pathname = usePathname();
  const title = pageTitles[pathname] ?? "Workspace";

  return (
    <div className="app">
      <Sidebar />
      <main className="main">
        <header className="page-head">
          <h1>{title}</h1>
          <div className="top-user">{employee.name}</div>
        </header>
        {children}
      </main>
    </div>
  );
}
