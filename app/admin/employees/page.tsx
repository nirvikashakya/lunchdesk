import { adminEmployees } from "@/lib/mock-data";

export default function AdminEmployeesPage() {
  return (
    <section className="card">
      <h2>Employees</h2>
      <p className="sub-title">Lunch account and subscription status.</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Name</th><th>Email</th><th className="num">Balance</th><th>Status</th></tr>
          </thead>
          <tbody>
            {adminEmployees.map((employee) => (
              <tr key={employee.id}>
                <td>{employee.name}</td>
                <td>{employee.email}</td>
                <td className="num">Rs. {employee.balance}</td>
                <td><span className={`tag ${employee.status === "active" ? "credit" : "debit"}`}>
                  {employee.status === "active" ? "Active" : "Inactive"}
                </span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
