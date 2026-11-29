import type { Metadata } from "next";
import { AppShell } from "@/components/AppShell";
import { notifications } from "@/lib/mock-data";

export const metadata: Metadata = { title: "Notifications" };

export default function NotificationsPage() {
  return (
    <AppShell
      title="Notifications"
      description="Updates about your orders and balance."
    >
      <div className="card">
        <h2>Recent notifications</h2>
        <ul className="notif-list">
          {notifications.map((notification) => (
            <li
              className={notification.unread ? "notif unread" : "notif"}
              key={notification.id}
            >
              <div>
                <strong>{notification.title}</strong>
                <p>{notification.body}</p>
              </div>
              <small>{notification.time}</small>
            </li>
          ))}
        </ul>
      </div>
    </AppShell>
  );
}
