import Link from "next/link";
import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth/require-auth";

function MetricCard({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <article className="rounded-2xl border border-border/55 bg-surface2 p-5">
      <p className="text-[11px] uppercase tracking-[0.15em] text-muted">{label}</p>
      <p className="mt-3 font-serif text-4xl font-semibold text-primary">{value}</p>
      <p className="mt-2 text-sm text-secondary">{hint}</p>
    </article>
  );
}

export default async function DashboardPage() {
  const { workspace } = await requireAuth();

  const [leadCount, campaignCount, replyCount, meetingCount, latestLeads] = await Promise.all([
    prisma.lead.count({ where: { workspaceId: workspace.id } }),
    prisma.campaign.count({ where: { workspaceId: workspace.id } }),
    prisma.replyEvent.count({ where: { campaignLead: { campaign: { workspaceId: workspace.id } } } }),
    prisma.meetingEvent.count({ where: { campaignLead: { campaign: { workspaceId: workspace.id } } } }),
    prisma.lead.findMany({
      where: { workspaceId: workspace.id },
      orderBy: { createdAt: "desc" },
      take: 5,
      select: {
        id: true,
        fullName: true,
        email: true,
        company: true,
        status: true,
      },
    }),
  ]);

  return (
    <div className="space-y-8">
      <section>
        <h2 className="font-serif text-2xl font-semibold text-primary">Workspace Snapshot</h2>
        <p className="mt-2 text-sm text-secondary">Track pipeline health and campaign momentum at a glance.</p>
        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <MetricCard label="Leads" value={String(leadCount)} hint="Contacts currently in your workspace." />
          <MetricCard label="Campaigns" value={String(campaignCount)} hint="Draft + active outreach campaigns." />
          <MetricCard label="Replies" value={String(replyCount)} hint="Total reply events tracked." />
          <MetricCard label="Meetings" value={String(meetingCount)} hint="Meetings recorded from outreach." />
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-[2fr_1fr]">
        <article className="rounded-2xl border border-border/55 bg-surface2 p-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-semibold text-primary">Recent Leads</h3>
            <Link href="/leads" className="text-xs uppercase tracking-[0.13em] text-gold hover:text-[#e3c692]">
              View All
            </Link>
          </div>

          {latestLeads.length === 0 ? (
            <p className="rounded-xl border border-dashed border-border/45 bg-surface1 px-4 py-6 text-sm text-secondary">
              No leads yet. Start by importing a CSV in the Leads section.
            </p>
          ) : (
            <div className="overflow-hidden rounded-xl border border-border/45">
              <table className="w-full text-left text-sm">
                <thead className="bg-surface1 text-muted">
                  <tr>
                    <th className="px-4 py-3 font-medium">Name</th>
                    <th className="px-4 py-3 font-medium">Company</th>
                    <th className="px-4 py-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {latestLeads.map((lead) => (
                    <tr key={lead.id} className="border-t border-border/35 text-secondary">
                      <td className="px-4 py-3">
                        <p className="text-primary">{lead.fullName}</p>
                        <p className="text-xs text-muted">{lead.email}</p>
                      </td>
                      <td className="px-4 py-3">{lead.company ?? "-"}</td>
                      <td className="px-4 py-3">{lead.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </article>

        <article className="rounded-2xl border border-border/55 bg-surface2 p-5">
          <h3 className="font-semibold text-primary">Quick Actions</h3>
          <div className="mt-4 space-y-2.5">
            {[
              { href: "/leads", label: "Import leads" },
              { href: "/campaigns", label: "Create campaign" },
              { href: "/analytics", label: "View analytics" },
              { href: "/settings", label: "Configure workspace" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-xl border border-border/45 bg-surface1 px-4 py-3 text-sm text-secondary transition-colors hover:border-gold/30 hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
}
