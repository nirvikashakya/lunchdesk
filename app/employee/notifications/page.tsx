import { notifications } from "@/lib/mock-data";

export default function EmployeeNotificationsPage() {
  return (
    <section className="card">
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
    </section>
  );
}
