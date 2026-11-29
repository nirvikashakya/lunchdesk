import type { Metadata } from "next";
import { RegisterForm } from "@/components/RegisterForm";

export const metadata: Metadata = { title: "Register" };

export default function RegisterPage() {
  return (
    <main className="auth-register-layout">
      <section className="auth-register-content">
        <p className="auth-eyebrow">Employee registration</p>
        <h1>Create Your Account</h1>
        <p className="auth-intro">Use your workplace details to get started. All fields are required.</p>
        <RegisterForm />
      </section>
    </main>
  );
}
