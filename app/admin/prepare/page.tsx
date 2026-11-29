import { prepareDate, prepareHasMenu, prepareList, prepareTotal } from "@/lib/mock-data";

export default function AdminPreparePage() {
  return (
    <section className="card">
      <h2>Preparation for {prepareDate}</h2>
      <p className="sub-title">
        {prepareHasMenu ? "Meal quantities based on confirmed orders." : "No menu on weekends; no meals need preparation."}
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Meal</th><th className="num">Quantity to prepare</th><th className="num">Unit price</th><th className="num">Total</th></tr>
          </thead>
          <tbody>
            {prepareList.map((item) => (
              <tr key={item.meal}>
                <td>{item.meal}</td>
                <td className="num">{item.quantity}</td>
                <td className="num">Rs. {item.price}</td>
                <td className="num">Rs. {item.quantity * item.price}</td>
              </tr>
            ))}
            <tr className="table-total">
              <td>Total</td>
              <td className="num">{prepareTotal} meals</td>
              <td />
              <td className="num">Rs. 0</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
