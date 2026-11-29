import type { Metadata } from "next";
import { RegisterForm } from "@/components/RegisterForm";

export const metadata: Metadata = { title: "Register" };

export default function RegisterPage() {
  return (
    <main className="auth-page">
      <div className="card auth-card">
        <div className="brand">LunchDesk</div>
        <h1>Create your account</h1>
        <p className="sub">Subscribe to get access and a Rs. 1000 lunch balance.</p>
        <RegisterForm />
      </div>
    </main>
  );
}
