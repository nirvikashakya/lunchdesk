"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { FormEvent } from "react";

export function LoginForm() {
  const router = useRouter();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push("/employee/dashboard");
  }

  return (
    <>
      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="email">Email address</label>
          <input id="email" name="email" type="email" placeholder="name@company.com" autoComplete="email" required />
        </div>
        <div className="field">
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" placeholder="Enter your password" autoComplete="current-password" required />
        </div>
        <button type="submit" className="btn btn-block auth-submit">Log in</button>
      </form>
      <p className="switch">
        Don&apos;t have an account? <Link href="/register">Register here.</Link>
      </p>
    </>
  );
}
