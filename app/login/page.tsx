import type { Metadata } from "next";
import { LoginForm } from "@/components/LoginForm";

export const metadata: Metadata = { title: "Log in" };

export default function LoginPage() {
  return (
    <main className="auth-page">
      <div className="card auth-card">
        <div className="brand">LunchDesk</div>
        <h1>Welcome back</h1>
        <p className="sub">Log in to order and collect your lunch.</p>
        <LoginForm />
      </div>
    </main>
  );
}
