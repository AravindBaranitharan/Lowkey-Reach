import Link from "next/link";
import { ReactNode } from "react";
import { requireAuth } from "@/lib/auth/require-auth";
import { signOutAction } from "@/app/(auth)/actions";

export const dynamic = "force-dynamic";

const appNav = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/leads", label: "Leads" },
  { href: "/campaigns", label: "Campaigns" },
  { href: "/analytics", label: "Analytics" },
  { href: "/settings", label: "Settings" },
];

export default async function AppLayout({ children }: { children: ReactNode }) {
  const { user, workspace } = await requireAuth();

  return (
    <main className="container-main py-6 md:py-8">
      <div className="grid gap-6 lg:grid-cols-[250px_1fr]">
        <aside className="rounded-card border border-border/60 bg-surface1 p-5 lg:sticky lg:top-6 lg:h-[calc(100vh-48px)] lg:flex lg:flex-col lg:justify-between">
          <div>
            <Link href="/dashboard" className="mb-8 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-gold/25 bg-gold/10">
                <span className="font-serif text-sm font-bold text-gold">LR</span>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.16em] text-muted">Workspace</p>
                <p className="text-sm font-medium text-primary">{workspace.name}</p>
              </div>
            </Link>

            <nav className="space-y-1.5">
              {appNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block rounded-xl border border-transparent px-3 py-2.5 text-sm text-secondary transition-colors hover:border-border/50 hover:bg-surface2 hover:text-primary"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <form action={signOutAction} className="mt-8">
            <button
              type="submit"
              className="h-11 w-full rounded-full border border-border/65 bg-surface2 text-xs font-semibold uppercase tracking-[0.12em] text-secondary transition-colors hover:border-gold/30 hover:text-gold"
            >
              Sign Out
            </button>
          </form>
        </aside>

        <section className="min-w-0 rounded-card border border-border/60 bg-surface1 p-6 md:p-8">
          <header className="mb-8 flex flex-col gap-5 border-b border-border/35 pb-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-gold">Lowkey-Reach OS</p>
              <h1 className="mt-2 font-serif text-3xl font-semibold text-primary">{workspace.name}</h1>
            </div>
            <div className="rounded-xl border border-border/50 bg-surface2 px-4 py-3">
              <p className="text-[11px] uppercase tracking-[0.16em] text-muted">Signed in as</p>
              <p className="mt-1 text-sm text-primary">{user.email}</p>
            </div>
          </header>

          {children}
        </section>
      </div>
    </main>
  );
}