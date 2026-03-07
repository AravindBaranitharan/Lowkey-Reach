import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth/require-auth";

export default async function CampaignsPage() {
  const { workspace } = await requireAuth();

  const campaigns = await prisma.campaign.findMany({
    where: { workspaceId: workspace.id },
    include: {
      _count: {
        select: { campaignLeads: true, steps: true },
      },
    },
    orderBy: { updatedAt: "desc" },
    take: 20,
  });

  return (
    <div className="space-y-6">
      <section>
        <h2 className="font-serif text-2xl font-semibold text-primary">Campaigns</h2>
        <p className="mt-2 text-sm text-secondary">Design sequences, attach leads, and control send behavior.</p>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {campaigns.length === 0 ? (
          <article className="md:col-span-2 xl:col-span-3 rounded-2xl border border-dashed border-border/45 bg-surface2 px-5 py-8 text-sm text-secondary">
            No campaigns yet. Campaign builder UI and sequence editor come in the next milestone.
          </article>
        ) : (
          campaigns.map((campaign) => (
            <article key={campaign.id} className="rounded-2xl border border-border/55 bg-surface2 p-5">
              <p className="text-[11px] uppercase tracking-[0.14em] text-muted">{campaign.status}</p>
              <h3 className="mt-2 text-lg font-semibold text-primary">{campaign.name}</h3>
              <p className="mt-1 text-sm text-secondary">{campaign.goal ?? "No goal set"}</p>
              <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-xl border border-border/45 bg-surface1 px-3 py-2">
                  <p className="text-muted">Steps</p>
                  <p className="mt-1 text-primary">{campaign._count.steps}</p>
                </div>
                <div className="rounded-xl border border-border/45 bg-surface1 px-3 py-2">
                  <p className="text-muted">Leads</p>
                  <p className="mt-1 text-primary">{campaign._count.campaignLeads}</p>
                </div>
              </div>
            </article>
          ))
        )}
      </section>
    </div>
  );
}
