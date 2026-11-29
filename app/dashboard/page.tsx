import type { Metadata } from "next";
import { AppShell } from "@/components/AppShell";
import { StatusTag } from "@/components/StatusTag";
import { dashboardStats, recentOrders } from "@/lib/mock-data";

export const metadata: Metadata = { title: "Dashboard" };

export default function DashboardPage() {
  return (
    <AppShell
      title="Dashboard"
      description="Your meals, balance and cutoff time in one place."
    >
      <div className="stats">
        {dashboardStats.map((stat) => (
          <div className="card stat" key={stat.label}>
            <div className="label">{stat.label}</div>
            <div className="value">{stat.value}</div>
            <div className="note">{stat.note}</div>
          </div>
        ))}
      </div>

      <div className="card">
        <h2>Recent orders</h2>
        <div className="sub-title">Your latest meal orders.</div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Meal</th>
                <th>Status</th>
                <th className="num">Price</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id}>
                  <td>{order.date}</td>
                  <td>{order.meal}</td>
                  <td>
                    <StatusTag status={order.status} />
                  </td>
                  <td className="num">Rs. {order.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppShell>
  );
}
