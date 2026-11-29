import { StatCard } from "@/components/StatCard";
import { novemberDailyReports, novemberTotalRevenue } from "@/lib/mock-data";

export default function AdminReportsPage() {
  return (
    <>
      <section className="stats" aria-label="November revenue">
        <StatCard label="Total revenue" value={`Rs. ${novemberTotalRevenue.toLocaleString("en-IN")}`} note="November 2026" />
      </section>
      <section className="card">
        <h2>Meals per day</h2>
        <p className="sub-title">Daily meal orders and revenue for November 2026.</p>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Date</th><th className="num">Meals</th><th className="num">Revenue</th></tr></thead>
            <tbody>
              {novemberDailyReports.map((report) => (
                <tr key={report.date}>
                  <td>{report.date}</td>
                  <td className="num">{report.meals}</td>
                  <td className="num">Rs. {report.revenue.toLocaleString("en-IN")}</td>
                </tr>
              ))}
              <tr className="table-total">
                <td>Monthly total</td>
                <td className="num">{novemberDailyReports.reduce((total, report) => total + report.meals, 0)}</td>
                <td className="num">Rs. {novemberTotalRevenue.toLocaleString("en-IN")}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
