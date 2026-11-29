"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { FormEvent } from "react";

export function RegisterForm() {
  const router = useRouter();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push("/login");
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="name">Full name</label>
          <input type="text" id="name" name="name" required />
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" required />
        </div>
        <div className="field">
          <label htmlFor="password">Password</label>
          <input type="password" id="password" name="password" required />
        </div>
        <div className="field">
          <label htmlFor="confirm">Confirm password</label>
          <input type="password" id="confirm" name="confirm" required />
        </div>
        <button type="submit" className="btn btn-block">
          Register
        </button>
      </form>
      <p className="switch">
        Already registered? <Link href="/login">Log in</Link>
      </p>
    </>
  );
}
