import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth/require-auth";
import LeadsWorkspace from "@/components/leads/leads-workspace";

export const dynamic = "force-dynamic";

export default async function LeadsPage() {
  const { workspace } = await requireAuth();

  const leads = await prisma.lead.findMany({
    where: { workspaceId: workspace.id },
    orderBy: { createdAt: "desc" },
    take: 100,
    select: {
      id: true,
      fullName: true,
      email: true,
      company: true,
      title: true,
      status: true,
      createdAt: true,
    },
  });

  const mappedLeads = leads.map((lead) => ({
    ...lead,
    createdAt: lead.createdAt.toISOString().slice(0, 10),
  }));

  return <LeadsWorkspace leads={mappedLeads} />;
}