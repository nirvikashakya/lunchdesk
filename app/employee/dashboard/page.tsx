import { StatCard } from "@/components/StatCard";
import { StatusTag } from "@/components/StatusTag";
import { dashboardStats, recentOrders } from "@/lib/mock-data";

export default function DashboardPage() {
  return (
    <>
      <section className="stats" aria-label="Lunch account summary">
        {dashboardStats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </section>

      <section className="card" aria-labelledby="recent-orders-title">
        <h2 id="recent-orders-title">Recent orders</h2>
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
                  <td><StatusTag status={order.status} /></td>
                  <td className="num">Rs. {order.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
