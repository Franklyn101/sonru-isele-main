"use client";

import { useActionState } from "react";
import { login } from "@/app/admin/actions";

export function LoginForm() {
  const [error, action, pending] = useActionState(login, null);
  return (
    <main className="flex min-h-svh items-center justify-center bg-secondary px-4">
      <form action={action} className="w-full max-w-sm rounded-2xl border border-border bg-card p-6 shadow-soft sm:p-8">
        <h1 className="text-xl font-semibold">Sonru Isele admin</h1>
        <p className="mt-1 text-sm text-muted-foreground">Sign in to change photos and text on the website.</p>
        <label htmlFor="password" className="mt-6 block text-sm font-medium">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoFocus
          autoComplete="current-password"
          aria-describedby={error ? "login-error" : undefined}
          className="mt-1.5 w-full rounded-lg border border-input bg-background px-3 py-2.5 text-base outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
        />
        {error && (
          <p id="login-error" role="alert" className="mt-3 text-sm text-destructive">
            {error}
          </p>
        )}
        <button
          disabled={pending}
          className="mt-5 w-full rounded-lg bg-primary min-h-11 px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-60"
        >
          {pending ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </main>
  );
}
