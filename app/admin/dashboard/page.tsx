import { StatCard } from "@/components/StatCard";
import { StatusTag } from "@/components/StatusTag";
import { adminDashboardStats, adminOrders } from "@/lib/mock-data";

export default function AdminDashboardPage() {
  const stats = Array.isArray(adminDashboardStats)
    ? adminDashboardStats
    : [
        { label: "Orders today", value: String(adminOrders.length), note: "28 November 2026" },
        { label: "Collected", value: String(adminOrders.filter((order) => order.collectionStatus === "collected").length), note: "Meals collected" },
        { label: "Pending", value: String(adminOrders.filter((order) => order.collectionStatus === "pending").length), note: "Awaiting collection" },
        { label: "Revenue", value: `Rs. ${adminOrders.reduce((total, order) => total + order.price, 0).toLocaleString("en-IN")}`, note: "Today's lunch orders" },
      ];
  return (
    <>
      <section className="stats stats-four" aria-label="Lunch service summary">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </section>

      <section className="card" aria-labelledby="admin-recent-orders-title">
        <h2 id="admin-recent-orders-title">Recent orders</h2>
        <div className="sub-title">Latest employee lunch orders for 28 Nov 2026.</div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Employee</th>
                <th>Employee ID</th>
                <th>Selected meal</th>
                <th className="num">Price</th>
                <th>Order status</th>
                <th>Collection status</th>
              </tr>
            </thead>
            <tbody>
              {adminOrders.slice(0, 6).map((order) => (
                <tr key={order.id}>
                  <td>{order.employeeName}</td>
                  <td>{order.employeeId}</td>
                  <td>{order.meal}</td>
                  <td className="num">Rs. {order.price}</td>
                  <td><StatusTag status={order.status} /></td>
                  <td>
                    <span className={`tag ${order.collectionStatus === "collected" ? "credit" : "pending"}`}>
                      {order.collectionStatus === "collected" ? "Collected" : "Pending"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="note">Showing 6 of {adminOrders.length} orders.</p>
      </section>
    </>
  );
}
