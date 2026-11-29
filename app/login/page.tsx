import type { Metadata } from "next";
import { AuthPromo } from "@/components/AuthPromo";
import { LoginForm } from "@/components/LoginForm";

export const metadata: Metadata = { title: "Log in" };

export default function LoginPage() {
  return (
    <main className="auth-login-layout">
      <AuthPromo />
      <section className="auth-login-main">
        <p className="auth-help">Need help? Contact support</p>
        <div className="auth-login-content">
          <h1>Welcome Back</h1>
          <p className="auth-intro">Sign in to your LunchDesk account.</p>
          <LoginForm />
        </div>
        <p className="auth-copyright">© 2026 LunchDesk. All rights reserved.</p>
      </section>
    </main>
  );
}
