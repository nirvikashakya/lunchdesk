"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { employee } from "@/lib/mock-data";

const navigation = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/calendar", label: "Meal Calendar" },
  { href: "/qr", label: "My QR" },
  { href: "/orders", label: "Order History" },
  { href: "/balance", label: "Balance" },
  { href: "/notifications", label: "Notifications", badge: 2 },
];

type AppShellProps = {
  title: string;
  description: string;
  children: ReactNode;
};

export function AppShell({ title, description, children }: AppShellProps) {
  const pathname = usePathname();

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="logo">
          <div className="logo-icon">L</div>
          <div>
            <strong>LunchDesk</strong>
            <small>Employee</small>
          </div>
        </div>

        <div className="nav-title">Workspace</div>
        <nav className="nav" aria-label="Main navigation">
          {navigation.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={active ? "active" : undefined}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
                {item.badge ? <span className="badge">{item.badge}</span> : null}
              </Link>
            );
          })}
        </nav>

        <div className="help-card">
          <strong>Lunch, sorted.</strong>
          Good food for your workday.
        </div>

        <div className="user-box">
          <div className="avatar">{employee.initials}</div>
          <div>
            {employee.name}
            <small>{employee.role}</small>
          </div>
        </div>
      </aside>

      <main className="main">
        <div className="page-head">
          <div>
            <h1>{title}</h1>
            <p>{description}</p>
          </div>
          <div className="top-user">
            <span className="avatar">{employee.initials}</span> {employee.name}
          </div>
        </div>
        {children}
      </main>
    </div>
  );
}
