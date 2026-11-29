import { StatCard } from "@/components/StatCard";
import { balanceStats, transactions } from "@/lib/mock-data";

export default function EmployeeBalancePage() {
  return (
    <>
      <section className="stats" aria-label="Balance summary">
        {balanceStats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </section>

      <section className="card">
        <h2>Transaction history</h2>
        <div className="sub-title">Posted credits and debits to your meal account.</div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Type</th>
                <th className="num">Amount</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((transaction) => (
                <tr key={transaction.id}>
                  <td>{transaction.date}</td>
                  <td>{transaction.description}</td>
                  <td>
                    <span className={`tag ${transaction.type}`}>
                      {transaction.type === "credit" ? "Credit" : "Debit"}
                    </span>
                  </td>
                  <td className="num">
                    {transaction.type === "credit" ? "+" : "−"} Rs. {transaction.amount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
