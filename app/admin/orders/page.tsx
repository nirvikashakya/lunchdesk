import { StatusTag } from "@/components/StatusTag";
import { adminOrders } from "@/lib/mock-data";

export default function AdminOrdersPage() {
  return (
    <section className="card">
      <h2>All orders</h2>
      <p className="sub-title">Employee lunch orders for November 2026.</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Employee</th><th>Meal</th><th>Date</th><th>Status</th></tr>
          </thead>
          <tbody>
            {adminOrders.map((order) => (
              <tr key={order.id}>
                <td>{order.employeeName}</td>
                <td>{order.meal}</td>
                <td>{order.date}</td>
                <td><StatusTag status={order.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
