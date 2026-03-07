import {
  addSequenceStepAction,
  createCampaignAction,
  deleteCampaignAction,
  deleteSequenceStepAction,
  updateCampaignStatusAction,
} from "@/app/(app)/campaigns/actions";
import { CAMPAIGN_STATUSES, STEP_TYPES } from "@/app/(app)/campaigns/constants";
import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth/require-auth";

export const dynamic = "force-dynamic";

export default async function CampaignsPage() {
  const { workspace } = await requireAuth();

  const campaigns = await prisma.campaign.findMany({
    where: { workspaceId: workspace.id },
    include: {
      steps: {
        orderBy: { stepOrder: "asc" },
      },
      _count: {
        select: {
          campaignLeads: true,
          steps: true,
        },
      },
    },
    orderBy: { updatedAt: "desc" },
    take: 25,
  });

  return (
    <div className="space-y-6">
      <section>
        <h2 className="font-serif text-2xl font-semibold text-primary">Campaign Builder</h2>
        <p className="mt-2 text-sm text-secondary">Create campaigns, define sequence steps, and tune send behavior.</p>
      </section>

      <section className="rounded-2xl border border-border/55 bg-surface2 p-5">
        <h3 className="text-base font-semibold text-primary">Create campaign</h3>
        <form action={createCampaignAction} className="mt-4 grid gap-3 md:grid-cols-[1.2fr_1fr_auto] md:items-end">
          <div>
            <label htmlFor="campaignName" className="mb-1.5 block text-xs uppercase tracking-[0.12em] text-muted">
              Campaign name
            </label>
            <input
              id="campaignName"
              name="name"
              required
              className="h-11 w-full rounded-xl border border-border/55 bg-surface1 px-3.5 text-sm text-primary outline-none transition-colors focus:border-gold/50"
              placeholder="Founder outbound Q2"
            />
          </div>

          <div>
            <label htmlFor="campaignGoal" className="mb-1.5 block text-xs uppercase tracking-[0.12em] text-muted">
              Goal
            </label>
            <input
              id="campaignGoal"
              name="goal"
              className="h-11 w-full rounded-xl border border-border/55 bg-surface1 px-3.5 text-sm text-primary outline-none transition-colors focus:border-gold/50"
              placeholder="Book 30 intro calls"
            />
          </div>

          <button
            type="submit"
            className="h-11 rounded-full bg-gold px-5 text-xs font-semibold uppercase tracking-[0.12em] text-bg transition-colors hover:bg-gold-dim"
          >
            Create
          </button>
        </form>
      </section>

      <section className="space-y-5">
        {campaigns.length === 0 ? (
          <article className="rounded-2xl border border-dashed border-border/45 bg-surface2 px-5 py-8 text-sm text-secondary">
            No campaigns yet. Create your first campaign and add sequence steps below.
          </article>
        ) : (
          campaigns.map((campaign) => (
            <article key={campaign.id} className="rounded-2xl border border-border/55 bg-surface2 p-5">
              <header className="flex flex-col gap-4 border-b border-border/35 pb-5 lg:flex-row lg:items-start lg:justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.15em] text-gold">Campaign</p>
                  <h3 className="mt-2 text-xl font-semibold text-primary">{campaign.name}</h3>
                  <p className="mt-1 text-sm text-secondary">{campaign.goal ?? "No goal set yet."}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-border/60 bg-surface1 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">
                    {campaign.status}
                  </span>
                  <form action={deleteCampaignAction}>
                    <input type="hidden" name="campaignId" value={campaign.id} />
                    <button
                      type="submit"
                      className="h-9 rounded-full border border-red-500/30 bg-red-500/10 px-3 text-[11px] font-semibold uppercase tracking-[0.1em] text-red-300 transition-colors hover:bg-red-500/20"
                    >
                      Delete Campaign
                    </button>
                  </form>
                </div>
              </header>

              <div className="mt-5 grid gap-5 lg:grid-cols-[1.2fr_2fr]">
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="rounded-xl border border-border/45 bg-surface1 px-3 py-2">
                      <p className="text-muted">Steps</p>
                      <p className="mt-1 text-primary">{campaign._count.steps}</p>
                    </div>
                    <div className="rounded-xl border border-border/45 bg-surface1 px-3 py-2">
                      <p className="text-muted">Leads</p>
                      <p className="mt-1 text-primary">{campaign._count.campaignLeads}</p>
                    </div>
                  </div>

                  <form action={updateCampaignStatusAction} className="rounded-xl border border-border/45 bg-surface1 p-3">
                    <input type="hidden" name="campaignId" value={campaign.id} />
                    <label htmlFor={`status-${campaign.id}`} className="mb-1.5 block text-xs uppercase tracking-[0.12em] text-muted">
                      Campaign status
                    </label>
                    <div className="flex items-center gap-2">
                      <select
                        id={`status-${campaign.id}`}
                        name="status"
                        defaultValue={campaign.status}
                        className="h-10 flex-1 rounded-lg border border-border/55 bg-surface2 px-3 text-xs font-medium text-secondary outline-none transition-colors focus:border-gold/50"
                      >
                        {CAMPAIGN_STATUSES.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                      <button
                        type="submit"
                        className="h-10 rounded-full border border-border/55 bg-surface2 px-3 text-[11px] font-semibold uppercase tracking-[0.1em] text-secondary transition-colors hover:border-gold/30 hover:text-gold"
                      >
                        Save
                      </button>
                    </div>
                  </form>
                </div>

                <div className="space-y-4">
                  <div className="rounded-xl border border-border/45 bg-surface1 p-3.5">
                    <div className="mb-3 flex items-center justify-between">
                      <h4 className="text-sm font-semibold text-primary">Sequence steps</h4>
                    </div>

                    {campaign.steps.length === 0 ? (
                      <p className="rounded-lg border border-dashed border-border/45 bg-surface2 px-3 py-6 text-sm text-secondary">
                        No steps yet. Add your first message below.
                      </p>
                    ) : (
                      <div className="space-y-2.5">
                        {campaign.steps.map((step) => (
                          <div key={step.id} className="rounded-lg border border-border/45 bg-surface2 px-3 py-3">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex items-center gap-2 text-xs">
                                <span className="rounded-full border border-border/55 bg-surface1 px-2 py-0.5 font-semibold text-muted">
                                  STEP {step.stepOrder}
                                </span>
                                <span className="rounded-full border border-border/55 bg-surface1 px-2 py-0.5 font-semibold text-muted">
                                  {step.type}
                                </span>
                                <span className="text-muted">Delay: {step.delayHours}h</span>
                                <span className="text-muted">Stop on reply: {step.stopOnReply ? "Yes" : "No"}</span>
                              </div>

                              <form action={deleteSequenceStepAction}>
                                <input type="hidden" name="stepId" value={step.id} />
                                <button
                                  type="submit"
                                  className="rounded-full border border-red-500/30 bg-red-500/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-red-300 transition-colors hover:bg-red-500/20"
                                >
                                  Remove
                                </button>
                              </form>
                            </div>

                            {step.subject ? <p className="mt-2 text-xs text-primary">Subject: {step.subject}</p> : null}
                            <p className="mt-1 text-xs text-secondary">{step.bodyTemplate}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <form action={addSequenceStepAction} className="space-y-3 rounded-xl border border-border/45 bg-surface1 p-3.5">
                    <input type="hidden" name="campaignId" value={campaign.id} />
                    <h4 className="text-sm font-semibold text-primary">Add step</h4>

                    <div className="grid gap-3 md:grid-cols-3">
                      <div>
                        <label className="mb-1.5 block text-xs uppercase tracking-[0.12em] text-muted">Type</label>
                        <select
                          name="type"
                          defaultValue="EMAIL"
                          className="h-10 w-full rounded-lg border border-border/55 bg-surface2 px-3 text-xs font-medium text-secondary outline-none transition-colors focus:border-gold/50"
                        >
                          {STEP_TYPES.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="mb-1.5 block text-xs uppercase tracking-[0.12em] text-muted">Delay hours</label>
                        <input
                          name="delayHours"
                          type="number"
                          min={0}
                          max={720}
                          defaultValue={0}
                          className="h-10 w-full rounded-lg border border-border/55 bg-surface2 px-3 text-sm text-secondary outline-none transition-colors focus:border-gold/50"
                        />
                      </div>

                      <label className="flex items-end gap-2 text-xs text-secondary">
                        <input
                          type="checkbox"
                          name="stopOnReply"
                          defaultChecked
                          className="h-4 w-4 rounded border-border/60 bg-surface2 text-gold focus:ring-gold/30"
                        />
                        Stop when lead replies
                      </label>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs uppercase tracking-[0.12em] text-muted">Subject (optional)</label>
                      <input
                        name="subject"
                        className="h-10 w-full rounded-lg border border-border/55 bg-surface2 px-3 text-sm text-secondary outline-none transition-colors focus:border-gold/50"
                        placeholder="Quick idea for your growth pipeline"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs uppercase tracking-[0.12em] text-muted">Body template</label>
                      <textarea
                        name="bodyTemplate"
                        required
                        rows={4}
                        className="w-full rounded-lg border border-border/55 bg-surface2 px-3 py-2.5 text-sm text-secondary outline-none transition-colors focus:border-gold/50"
                        placeholder="Hey {{firstName}}, noticed your recent post on..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="h-10 rounded-full bg-gold px-4 text-[11px] font-semibold uppercase tracking-[0.11em] text-bg transition-colors hover:bg-gold-dim"
                    >
                      Add Step
                    </button>
                  </form>
                </div>
              </div>
            </article>
          ))
        )}
      </section>
    </div>
  );
}