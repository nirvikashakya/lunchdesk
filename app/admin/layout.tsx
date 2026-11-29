"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Sidebar, type SidebarLink } from "@/components/Sidebar";
import { adminUser } from "@/lib/mock-data";

const adminLinks: SidebarLink[] = [
  { href: "/admin/dashboard", label: "Dashboard" },
  { href: "/admin/scan", label: "Scan" },
  { href: "/admin/menu", label: "Menu" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/employees", label: "Employees" },
  { href: "/admin/prepare", label: "Prepare List" },
  { href: "/admin/reports", label: "Reports" },
];

const pageTitles: Record<string, string> = {
  "/admin/dashboard": "Dashboard",
  "/admin/scan": "Scan",
  "/admin/menu": "Menu",
  "/admin/orders": "Orders",
  "/admin/employees": "Employees",
  "/admin/prepare": "Prepare List",
  "/admin/reports": "Reports",
};

const pageDescriptions: Record<string, string> = {
  "/admin/dashboard": "A clear view of today’s lunch service. Let’s get everything ready.",
};

export default function AdminLayout({ children }: Readonly<{ children: ReactNode }>) {
  const pathname = usePathname();
  const title = pageTitles[pathname] ?? "Admin workspace";
  const description = pageDescriptions[pathname];

  return (
    <div className="app">
      <Sidebar
        links={adminLinks}
        brandLabel="Admin"
        user={adminUser}
        helpTitle="Lunch, sorted."
        helpText="Service today · 12:00–1:30 PM"
        navigationLabel="Workspace"
      />
      <main className="main">
        <header className="page-head">
          <div>
            <h1>{title}</h1>
            {description ? <p>{description}</p> : null}
          </div>
          <div className="top-user">{adminUser.name}</div>
        </header>
        {children}
      </main>
    </div>
  );
}
