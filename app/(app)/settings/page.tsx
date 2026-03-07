import { requireAuth } from "@/lib/auth/require-auth";

export default async function SettingsPage() {
  const { workspace, user, activeMembership } = await requireAuth();

  return (
    <div className="space-y-6">
      <section>
        <h2 className="font-serif text-2xl font-semibold text-primary">Settings</h2>
        <p className="mt-2 text-sm text-secondary">Workspace identity and membership controls.</p>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <article className="rounded-2xl border border-border/55 bg-surface2 p-5">
          <p className="text-[11px] uppercase tracking-[0.15em] text-muted">Workspace</p>
          <h3 className="mt-3 text-lg font-semibold text-primary">{workspace.name}</h3>
          <p className="mt-1 text-sm text-secondary">Slug: {workspace.slug}</p>
          <p className="mt-1 text-sm text-secondary">Created: {workspace.createdAt.toISOString().slice(0, 10)}</p>
        </article>

        <article className="rounded-2xl border border-border/55 bg-surface2 p-5">
          <p className="text-[11px] uppercase tracking-[0.15em] text-muted">Your Membership</p>
          <h3 className="mt-3 text-lg font-semibold text-primary">{activeMembership.role}</h3>
          <p className="mt-1 text-sm text-secondary">User: {user.email}</p>
          <p className="mt-1 text-sm text-secondary">Joined: {activeMembership.joinedAt.toISOString().slice(0, 10)}</p>
        </article>
      </section>

      <article className="rounded-2xl border border-dashed border-border/45 bg-surface2 px-5 py-6 text-sm text-secondary">
        Team invites, API keys, billing, and outbound provider settings will be added in upcoming milestones.
      </article>
    </div>
  );
}
