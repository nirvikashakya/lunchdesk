"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { employee } from "@/lib/mock-data";

export type SidebarLink = {
  href: string;
  label: string;
  badge?: number;
};

export type SidebarUser = {
  initials: string;
  name: string;
  role: string;
};

type SidebarProps = {
  links?: SidebarLink[];
  brandLabel?: string;
  user?: SidebarUser;
  helpTitle?: string;
  helpText?: string;
  navigationLabel?: string;
};

const employeeLinks: SidebarLink[] = [
  { href: "/employee/dashboard", label: "Dashboard" },
  { href: "/employee/calendar", label: "Meal Calendar" },
  { href: "/employee/qr", label: "My QR" },
  { href: "/employee/orders", label: "Order History" },
  { href: "/employee/balance", label: "Balance" },
  { href: "/employee/notifications", label: "Notifications", badge: 2 },
];

export function Sidebar({
  links = employeeLinks,
  brandLabel = "Employee",
  user = employee,
  helpTitle = "Need help?",
  helpText = "Contact your lunch administrator for assistance.",
  navigationLabel = "Workspace",
}: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      <Link className="logo" href={links[0]?.href ?? "/"}>
        <span className="logo-icon" aria-hidden="true">L</span>
        <span>
          <strong>LunchDesk</strong>
          <small>{brandLabel}</small>
        </span>
      </Link>

      <div className="nav-title">{navigationLabel}</div>
      <nav className="nav" aria-label={`${brandLabel} navigation`}>
        {links.map((item) => {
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
        <strong>{helpTitle}</strong>
        {helpText}
      </div>

      <div className="user-box">
        <div className="avatar">{user.initials}</div>
        <div>
          {user.name}
          <small>{user.role}</small>
        </div>
      </div>
    </aside>
  );
}
