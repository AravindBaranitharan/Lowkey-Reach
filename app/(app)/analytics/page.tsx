import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth/require-auth";

export default async function AnalyticsPage() {
  const { workspace } = await requireAuth();

  const [messagesSent, replies, meetings, latestMetrics] = await Promise.all([
    prisma.sendEvent.count({ where: { campaignLead: { campaign: { workspaceId: workspace.id } }, status: "SENT" } }),
    prisma.replyEvent.count({ where: { campaignLead: { campaign: { workspaceId: workspace.id } } } }),
    prisma.meetingEvent.count({ where: { campaignLead: { campaign: { workspaceId: workspace.id } } } }),
    prisma.usageMetric.findMany({
      where: { workspaceId: workspace.id },
      orderBy: { metricDate: "desc" },
      take: 7,
    }),
  ]);

  const replyRate = messagesSent === 0 ? 0 : (replies / messagesSent) * 100;

  return (
    <div className="space-y-6">
      <section>
        <h2 className="font-serif text-2xl font-semibold text-primary">Analytics</h2>
        <p className="mt-2 text-sm text-secondary">Measure output quality across sends, replies, and meetings.</p>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <article className="rounded-2xl border border-border/55 bg-surface2 p-5">
          <p className="text-[11px] uppercase tracking-[0.15em] text-muted">Messages Sent</p>
          <p className="mt-3 font-serif text-4xl font-semibold text-primary">{messagesSent}</p>
        </article>
        <article className="rounded-2xl border border-border/55 bg-surface2 p-5">
          <p className="text-[11px] uppercase tracking-[0.15em] text-muted">Replies</p>
          <p className="mt-3 font-serif text-4xl font-semibold text-primary">{replies}</p>
        </article>
        <article className="rounded-2xl border border-border/55 bg-surface2 p-5">
          <p className="text-[11px] uppercase tracking-[0.15em] text-muted">Meetings</p>
          <p className="mt-3 font-serif text-4xl font-semibold text-primary">{meetings}</p>
        </article>
        <article className="rounded-2xl border border-border/55 bg-surface2 p-5">
          <p className="text-[11px] uppercase tracking-[0.15em] text-muted">Reply Rate</p>
          <p className="mt-3 font-serif text-4xl font-semibold text-primary">{replyRate.toFixed(1)}%</p>
        </article>
      </section>

      <section className="rounded-2xl border border-border/55 bg-surface2 p-5">
        <h3 className="text-base font-semibold text-primary">Daily Usage (last 7 records)</h3>
        {latestMetrics.length === 0 ? (
          <p className="mt-3 text-sm text-secondary">No usage records yet. Metrics ingestion starts after send engine setup.</p>
        ) : (
          <div className="mt-4 overflow-x-auto rounded-xl border border-border/45">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-surface1 text-muted">
                <tr>
                  <th className="px-4 py-3 font-medium">Date</th>
                  <th className="px-4 py-3 font-medium">Messages</th>
                  <th className="px-4 py-3 font-medium">Replies</th>
                  <th className="px-4 py-3 font-medium">Meetings</th>
                </tr>
              </thead>
              <tbody>
                {latestMetrics.map((row) => (
                  <tr key={row.id} className="border-t border-border/35 text-secondary">
                    <td className="px-4 py-3">{row.metricDate.toISOString().slice(0, 10)}</td>
                    <td className="px-4 py-3">{row.messagesSent}</td>
                    <td className="px-4 py-3">{row.replies}</td>
                    <td className="px-4 py-3">{row.meetings}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}