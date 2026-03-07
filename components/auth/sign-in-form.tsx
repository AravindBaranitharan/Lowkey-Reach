"use client";

import Link from "next/link";
import { useFormState, useFormStatus } from "react-dom";
import { signInAction, type AuthActionState } from "@/app/(auth)/actions";

const initialState: AuthActionState = {};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      className="h-[50px] w-full rounded-full bg-gold text-sm font-semibold uppercase tracking-[0.08em] text-bg transition-colors hover:bg-gold-dim disabled:cursor-not-allowed disabled:opacity-65"
      disabled={pending}
    >
      {pending ? "Signing in..." : "Sign In"}
    </button>
  );
}

export default function SignInForm() {
  const [state, formAction] = useFormState(signInAction, initialState);

  return (
    <div className="w-full max-w-[460px] rounded-card border border-border/60 bg-surface1 p-8 shadow-luxury-lg md:p-10">
      <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.2em] text-gold">Welcome Back</p>
      <h1 className="mb-2 font-serif text-4xl font-semibold text-primary">Sign in to Lowkey-Reach</h1>
      <p className="mb-7 text-sm text-secondary">Manage leads, campaigns, and analytics from one workspace.</p>

      <form action={formAction} className="space-y-4">
        <div>
          <label htmlFor="email" className="mb-2 block text-xs font-medium uppercase tracking-[0.12em] text-muted">
            Work Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="h-12 w-full rounded-xl border border-border/55 bg-surface2 px-4 text-sm text-primary outline-none transition-colors focus:border-gold/50"
            placeholder="you@company.com"
          />
        </div>

        <div>
          <label htmlFor="password" className="mb-2 block text-xs font-medium uppercase tracking-[0.12em] text-muted">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            autoComplete="current-password"
            className="h-12 w-full rounded-xl border border-border/55 bg-surface2 px-4 text-sm text-primary outline-none transition-colors focus:border-gold/50"
            placeholder="Enter your password"
          />
        </div>

        {state.error ? (
          <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-300">{state.error}</p>
        ) : null}

        <SubmitButton />
      </form>

      <p className="mt-6 text-sm text-secondary">
        New to Lowkey-Reach?{" "}
        <Link href="/sign-up" className="text-gold transition-colors hover:text-[#e3c692]">
          Create account
        </Link>
      </p>
    </div>
  );
}
