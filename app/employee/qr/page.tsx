import { QrCountdown } from "@/components/QrCountdown";
import { qrMeal } from "@/lib/mock-data";

export default function EmployeeQrPage() {
  return (
    <section className="card qr-card">
      <h2>{qrMeal}</h2>
      <p className="sub-title">Today · 12:30 PM pickup</p>
      <QrCountdown />
      <p className="note">Each code is valid for 1 minute. Show it to the admin at the counter.</p>
    </section>
  );
}
