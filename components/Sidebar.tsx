"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { employee } from "@/lib/mock-data";

const navigation = [
  { href: "/employee/dashboard", label: "Dashboard" },
  { href: "/employee/calendar", label: "Meal Calendar" },
  { href: "/employee/qr", label: "My QR" },
  { href: "/employee/orders", label: "Order History" },
  { href: "/employee/balance", label: "Balance" },
  { href: "/employee/notifications", label: "Notifications", badge: 2 },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      <Link className="logo" href="/employee/dashboard">
        <span className="logo-icon" aria-hidden="true">L</span>
        <span>
          <strong>LunchDesk</strong>
          <small>Employee</small>
        </span>
      </Link>

      <div className="nav-title">Workspace</div>
      <nav className="nav" aria-label="Employee workspace">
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
        <strong>Need help?</strong>
        Contact your lunch administrator for assistance.
      </div>

      <div className="user-box">
        <div className="avatar">{employee.initials}</div>
        <div>
          {employee.name}
          <small>{employee.role}</small>
        </div>
      </div>
    </aside>
  );
}
