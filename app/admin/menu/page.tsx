import { menuItems } from "@/lib/mock-data";

export default function AdminMenuPage() {
  return (
    <section className="card">
      <div className="admin-table-heading">
        <div>
          <h2>Weekday menu</h2>
          <p className="sub-title">November 2026 · weekends have no menu.</p>
        </div>
        <button className="btn" type="button">Add item</button>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Date</th><th>Meal</th><th className="num">Price</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {menuItems.map((item) => (
              <tr key={item.id}>
                <td>{item.date}</td>
                <td>{item.meal}</td>
                <td className="num">Rs. {item.price}</td>
                <td><button className="btn btn-outline admin-edit-btn" type="button">Edit</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
