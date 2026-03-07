"use client";

import { useFormState, useFormStatus } from "react-dom";
import {
  createLeadAction,
  deleteLeadAction,
  importLeadsCsvAction,
  updateLeadStatusAction,
  type LeadActionState,
} from "@/app/(app)/leads/actions";

type LeadRow = {
  id: string;
  fullName: string;
  email: string;
  company: string | null;
  title: string | null;
  status: string;
  createdAt: string;
};

type LeadsWorkspaceProps = {
  leads: LeadRow[];
};

const initialState: LeadActionState = {};
const statusOptions = ["NEW", "CONTACTED", "REPLIED", "MEETING", "WON", "LOST", "ARCHIVED"];

function SubmitButton({ idleLabel, busyLabel }: { idleLabel: string; busyLabel: string }) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="h-11 rounded-full bg-gold px-5 text-xs font-semibold uppercase tracking-[0.12em] text-bg transition-colors hover:bg-gold-dim disabled:cursor-not-allowed disabled:opacity-70"
    >
      {pending ? busyLabel : idleLabel}
    </button>
  );
}

function FormMessage({ state }: { state: LeadActionState }) {
  if (state.error) {
    return <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-300">{state.error}</p>;
  }

  if (state.success) {
    return <p className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-300">{state.success}</p>;
  }

  return null;
}

function CreateLeadForm() {
  const [state, formAction] = useFormState(createLeadAction, initialState);

  return (
    <article className="rounded-2xl border border-border/55 bg-surface2 p-5">
      <h3 className="text-base font-semibold text-primary">Add lead manually</h3>
      <p className="mt-1 text-sm text-secondary">Capture high-intent leads one by one.</p>

      <form action={formAction} className="mt-4 space-y-3.5">
        <div className="grid gap-3 md:grid-cols-2">
          <div>
            <label htmlFor="fullName" className="mb-1.5 block text-xs uppercase tracking-[0.12em] text-muted">
              Full name
            </label>
            <input
              id="fullName"
              name="fullName"
              required
              className="h-11 w-full rounded-xl border border-border/55 bg-surface1 px-3.5 text-sm text-primary outline-none transition-colors focus:border-gold/50"
              placeholder="Sarah Chen"
            />
          </div>

          <div>
            <label htmlFor="email" className="mb-1.5 block text-xs uppercase tracking-[0.12em] text-muted">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="h-11 w-full rounded-xl border border-border/55 bg-surface1 px-3.5 text-sm text-primary outline-none transition-colors focus:border-gold/50"
              placeholder="sarah@company.com"
            />
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          <div>
            <label htmlFor="company" className="mb-1.5 block text-xs uppercase tracking-[0.12em] text-muted">
              Company
            </label>
            <input
              id="company"
              name="company"
              className="h-11 w-full rounded-xl border border-border/55 bg-surface1 px-3.5 text-sm text-primary outline-none transition-colors focus:border-gold/50"
              placeholder="NovaPulse"
            />
          </div>

          <div>
            <label htmlFor="title" className="mb-1.5 block text-xs uppercase tracking-[0.12em] text-muted">
              Title
            </label>
            <input
              id="title"
              name="title"
              className="h-11 w-full rounded-xl border border-border/55 bg-surface1 px-3.5 text-sm text-primary outline-none transition-colors focus:border-gold/50"
              placeholder="Growth Lead"
            />
          </div>
        </div>

        <FormMessage state={state} />

        <SubmitButton idleLabel="Add lead" busyLabel="Adding..." />
      </form>
    </article>
  );
}

function CsvImportForm() {
  const [state, formAction] = useFormState(importLeadsCsvAction, initialState);

  return (
    <article className="rounded-2xl border border-border/55 bg-surface2 p-5">
      <h3 className="text-base font-semibold text-primary">Import CSV</h3>
      <p className="mt-1 text-sm text-secondary">
        Upload a file with at least <span className="text-primary">name</span> and <span className="text-primary">email</span> columns.
      </p>

      <form action={formAction} className="mt-4 space-y-3.5">
        <div>
          <label htmlFor="csvFile" className="mb-1.5 block text-xs uppercase tracking-[0.12em] text-muted">
            CSV file
          </label>
          <input
            id="csvFile"
            name="csvFile"
            type="file"
            accept=".csv,text/csv"
            required
            className="block w-full rounded-xl border border-border/55 bg-surface1 px-3.5 py-2.5 text-sm text-secondary file:mr-3 file:rounded-full file:border-0 file:bg-gold/15 file:px-4 file:py-2 file:text-xs file:font-semibold file:uppercase file:tracking-[0.1em] file:text-gold"
          />
        </div>

        <div className="rounded-xl border border-border/50 bg-surface1 px-3.5 py-3 text-xs text-muted">
          Example header: <span className="text-secondary">name,email,company,title</span>
        </div>

        <FormMessage state={state} />

        <SubmitButton idleLabel="Import leads" busyLabel="Importing..." />
      </form>
    </article>
  );
}

export default function LeadsWorkspace({ leads }: LeadsWorkspaceProps) {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="font-serif text-2xl font-semibold text-primary">Leads</h2>
        <p className="mt-2 text-sm text-secondary">Import, segment, and manage people you plan to contact.</p>
      </section>

      <section className="grid gap-5 lg:grid-cols-2">
        <CreateLeadForm />
        <CsvImportForm />
      </section>

      <section className="rounded-2xl border border-border/55 bg-surface2 p-5">
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm text-muted">Showing {leads.length} lead(s)</p>
        </div>

        {leads.length === 0 ? (
          <p className="rounded-xl border border-dashed border-border/45 bg-surface1 px-4 py-8 text-sm text-secondary">
            No leads yet. Add one manually or import from CSV.
          </p>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-border/45">
            <table className="w-full min-w-[860px] text-left text-sm">
              <thead className="bg-surface1 text-muted">
                <tr>
                  <th className="px-4 py-3 font-medium">Lead</th>
                  <th className="px-4 py-3 font-medium">Company</th>
                  <th className="px-4 py-3 font-medium">Title</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Created</th>
                  <th className="px-4 py-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((lead) => (
                  <tr key={lead.id} className="border-t border-border/35 text-secondary">
                    <td className="px-4 py-3">
                      <p className="text-primary">{lead.fullName}</p>
                      <p className="text-xs text-muted">{lead.email}</p>
                    </td>
                    <td className="px-4 py-3">{lead.company ?? "-"}</td>
                    <td className="px-4 py-3">{lead.title ?? "-"}</td>
                    <td className="px-4 py-3">
                      <form action={updateLeadStatusAction} className="flex items-center gap-2">
                        <input type="hidden" name="leadId" value={lead.id} />
                        <select
                          name="status"
                          defaultValue={lead.status}
                          className="h-9 rounded-lg border border-border/55 bg-surface1 px-3 text-xs font-medium text-secondary outline-none transition-colors focus:border-gold/50"
                        >
                          {statusOptions.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>
                        <button
                          type="submit"
                          className="h-9 rounded-full border border-border/55 bg-surface1 px-3 text-[11px] font-semibold uppercase tracking-[0.1em] text-secondary transition-colors hover:border-gold/30 hover:text-gold"
                        >
                          Save
                        </button>
                      </form>
                    </td>
                    <td className="px-4 py-3">{lead.createdAt}</td>
                    <td className="px-4 py-3">
                      <form action={deleteLeadAction}>
                        <input type="hidden" name="leadId" value={lead.id} />
                        <button
                          type="submit"
                          className="h-9 rounded-full border border-red-500/30 bg-red-500/10 px-3 text-[11px] font-semibold uppercase tracking-[0.1em] text-red-300 transition-colors hover:bg-red-500/20"
                        >
                          Delete
                        </button>
                      </form>
                    </td>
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