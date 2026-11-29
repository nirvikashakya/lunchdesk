import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Account created" };

export default function RegisterSuccessPage() {
  return (
    <main className="auth-success-page">
      <section className="success-card" aria-labelledby="success-title">
        <div className="success-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" focusable="false">
            <path d="m5 12 4.5 4.5L19 7" />
          </svg>
        </div>
        <h1 id="success-title">Account created!</h1>
        <p>Welcome to LunchDesk. Your employee account is ready.<br />Sign in to browse meals and start your subscription.</p>
        <Link className="btn btn-block auth-submit" href="/login">Continue to login</Link>
        <Link className="success-close" href="/login">Close</Link>
      </section>
    </main>
  );
}
