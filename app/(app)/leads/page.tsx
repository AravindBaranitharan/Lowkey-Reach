import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth/require-auth";

export default async function LeadsPage() {
  const { workspace } = await requireAuth();

  const leads = await prisma.lead.findMany({
    where: { workspaceId: workspace.id },
    orderBy: { createdAt: "desc" },
    take: 25,
  });

  return (
    <div className="space-y-6">
      <section>
        <h2 className="font-serif text-2xl font-semibold text-primary">Leads</h2>
        <p className="mt-2 text-sm text-secondary">Import, segment, and manage people you plan to contact.</p>
      </section>

      <section className="rounded-2xl border border-border/55 bg-surface2 p-5">
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm text-muted">Showing {leads.length} recent leads</p>
          <button
            type="button"
            className="h-10 rounded-full border border-border/50 bg-surface1 px-4 text-xs font-semibold uppercase tracking-[0.11em] text-secondary"
          >
            Import CSV (next)
          </button>
        </div>

        {leads.length === 0 ? (
          <p className="rounded-xl border border-dashed border-border/45 bg-surface1 px-4 py-8 text-sm text-secondary">
            No leads yet. CSV import and manual lead creation UI will be added in the next milestone.
          </p>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-border/45">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="bg-surface1 text-muted">
                <tr>
                  <th className="px-4 py-3 font-medium">Name</th>
                  <th className="px-4 py-3 font-medium">Email</th>
                  <th className="px-4 py-3 font-medium">Company</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((lead) => (
                  <tr key={lead.id} className="border-t border-border/35 text-secondary">
                    <td className="px-4 py-3 text-primary">{lead.fullName}</td>
                    <td className="px-4 py-3">{lead.email}</td>
                    <td className="px-4 py-3">{lead.company ?? "-"}</td>
                    <td className="px-4 py-3">{lead.status}</td>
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
