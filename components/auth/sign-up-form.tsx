"use client";

import Link from "next/link";
import { useFormState, useFormStatus } from "react-dom";
import { signUpAction, type AuthActionState } from "@/app/(auth)/actions";

const initialState: AuthActionState = {};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      className="h-[50px] w-full rounded-full bg-gold text-sm font-semibold uppercase tracking-[0.08em] text-bg transition-colors hover:bg-gold-dim disabled:cursor-not-allowed disabled:opacity-65"
      disabled={pending}
    >
      {pending ? "Creating account..." : "Create Account"}
    </button>
  );
}

export default function SignUpForm() {
  const [state, formAction] = useFormState(signUpAction, initialState);

  return (
    <div className="w-full max-w-[520px] rounded-card border border-border/60 bg-surface1 p-8 shadow-luxury-lg md:p-10">
      <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.2em] text-gold">Get Started</p>
      <h1 className="mb-2 font-serif text-4xl font-semibold text-primary">Create your workspace</h1>
      <p className="mb-7 text-sm text-secondary">Set up your team and start building outbound campaigns in minutes.</p>

      <form action={formAction} className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label htmlFor="name" className="mb-2 block text-xs font-medium uppercase tracking-[0.12em] text-muted">
              Full Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              autoComplete="name"
              className="h-12 w-full rounded-xl border border-border/55 bg-surface2 px-4 text-sm text-primary outline-none transition-colors focus:border-gold/50"
              placeholder="Aravind"
            />
          </div>

          <div>
            <label htmlFor="workspaceName" className="mb-2 block text-xs font-medium uppercase tracking-[0.12em] text-muted">
              Workspace Name
            </label>
            <input
              id="workspaceName"
              name="workspaceName"
              type="text"
              required
              className="h-12 w-full rounded-xl border border-border/55 bg-surface2 px-4 text-sm text-primary outline-none transition-colors focus:border-gold/50"
              placeholder="Lowkey Team"
            />
          </div>
        </div>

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
            minLength={8}
            autoComplete="new-password"
            className="h-12 w-full rounded-xl border border-border/55 bg-surface2 px-4 text-sm text-primary outline-none transition-colors focus:border-gold/50"
            placeholder="At least 8 characters"
          />
        </div>

        {state.error ? (
          <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-300">{state.error}</p>
        ) : null}

        <SubmitButton />
      </form>

      <p className="mt-6 text-sm text-secondary">
        Already have an account?{" "}
        <Link href="/sign-in" className="text-gold transition-colors hover:text-[#e3c692]">
          Sign in
        </Link>
      </p>
    </div>
  );
}
