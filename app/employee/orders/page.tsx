import { StatusTag } from "@/components/StatusTag";
import { allOrders } from "@/lib/mock-data";

export default function EmployeeOrdersPage() {
  return (
    <section className="card">
      <h2>All orders</h2>
      <div className="sub-title">Your meal orders and their status.</div>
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
            {allOrders.map((order) => (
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
  );
}
