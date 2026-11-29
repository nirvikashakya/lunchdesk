import type { Metadata } from "next";
import { AppShell } from "@/components/AppShell";
import { balanceStats, transactions } from "@/lib/mock-data";

export const metadata: Metadata = { title: "Balance" };

export default function BalancePage() {
  return (
    <AppShell
      title="Balance"
      description="Your meal balance, deposits and spending in one place."
    >
      <div className="stats">
        {balanceStats.map((stat) => (
          <div className="card stat" key={stat.label}>
            <div className="label">{stat.label}</div>
            <div className="value">{stat.value}</div>
            <div className="note">{stat.note}</div>
          </div>
        ))}
      </div>

      <div className="card">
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
      </div>
    </AppShell>
  );
}
