"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth/require-auth";

export const LEAD_STATUSES = [
  "NEW",
  "CONTACTED",
  "REPLIED",
  "MEETING",
  "WON",
  "LOST",
  "ARCHIVED",
] as const;

const leadStatusSet = new Set<string>(LEAD_STATUSES);

type LeadStatusValue = (typeof LEAD_STATUSES)[number];

export type LeadActionState = {
  error?: string;
  success?: string;
};

const createLeadSchema = z.object({
  fullName: z.string().trim().min(2, "Name must be at least 2 characters."),
  email: z.string().trim().email("Enter a valid email address."),
  company: z.string().trim().optional(),
  title: z.string().trim().optional(),
});

const updateStatusSchema = z.object({
  leadId: z.string().min(1),
  status: z.string().min(1),
});

const deleteLeadSchema = z.object({
  leadId: z.string().min(1),
});

function cleanOptional(value: string | undefined) {
  if (!value) {
    return undefined;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

function parseCsvLine(line: string): string[] {
  const cells: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const char = line[i];

    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
      continue;
    }

    if (char === "," && !inQuotes) {
      cells.push(current.trim());
      current = "";
      continue;
    }

    current += char;
  }

  cells.push(current.trim());
  return cells;
}

function normalizeHeader(header: string) {
  return header.trim().toLowerCase().replace(/[^a-z0-9]/g, "");
}

function getHeaderIndex(headers: string[], candidates: string[]) {
  const normalizedCandidates = new Set(candidates.map((item) => item.toLowerCase()));
  return headers.findIndex((header) => normalizedCandidates.has(header));
}

function parseCsvRows(csvText: string) {
  const lines = csvText
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  if (lines.length < 2) {
    return { rows: [], invalidRows: 0 };
  }

  const headerColumns = parseCsvLine(lines[0]).map(normalizeHeader);

  const fullNameIndex = getHeaderIndex(headerColumns, ["fullname", "name", "leadname"]);
  const emailIndex = getHeaderIndex(headerColumns, ["email", "workemail", "emailaddress"]);
  const companyIndex = getHeaderIndex(headerColumns, ["company", "organization", "org"]);
  const titleIndex = getHeaderIndex(headerColumns, ["title", "role", "jobtitle", "position"]);
  const websiteIndex = getHeaderIndex(headerColumns, ["website", "site", "domain"]);
  const linkedinIndex = getHeaderIndex(headerColumns, ["linkedin", "linkedinurl", "linkedinprofile"]);
  const notesIndex = getHeaderIndex(headerColumns, ["notes", "note", "comments", "comment"]);

  if (fullNameIndex < 0 || emailIndex < 0) {
    return { rows: [], invalidRows: lines.length - 1 };
  }

  const seenEmails = new Set<string>();
  const rows: Array<{
    fullName: string;
    email: string;
    company?: string;
    title?: string;
    website?: string;
    linkedinUrl?: string;
    notes?: string;
  }> = [];

  let invalidRows = 0;

  for (let i = 1; i < lines.length; i += 1) {
    const columns = parseCsvLine(lines[i]);
    const fullName = columns[fullNameIndex]?.trim() ?? "";
    const email = (columns[emailIndex] ?? "").trim().toLowerCase();

    if (!fullName || !email) {
      invalidRows += 1;
      continue;
    }

    if (seenEmails.has(email)) {
      invalidRows += 1;
      continue;
    }

    seenEmails.add(email);

    rows.push({
      fullName,
      email,
      company: cleanOptional(columns[companyIndex]),
      title: cleanOptional(columns[titleIndex]),
      website: cleanOptional(columns[websiteIndex]),
      linkedinUrl: cleanOptional(columns[linkedinIndex]),
      notes: cleanOptional(columns[notesIndex]),
    });
  }

  return { rows, invalidRows };
}

export async function createLeadAction(
  _prevState: LeadActionState,
  formData: FormData,
): Promise<LeadActionState> {
  const { workspace } = await requireAuth();

  const parsed = createLeadSchema.safeParse({
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    company: formData.get("company") ?? undefined,
    title: formData.get("title") ?? undefined,
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Could not create lead." };
  }

  const email = parsed.data.email.toLowerCase();

  const existingLead = await prisma.lead.findUnique({
    where: {
      workspaceId_email: {
        workspaceId: workspace.id,
        email,
      },
    },
  });

  if (existingLead) {
    return { error: "A lead with this email already exists in your workspace." };
  }

  await prisma.lead.create({
    data: {
      workspaceId: workspace.id,
      fullName: parsed.data.fullName,
      email,
      company: cleanOptional(parsed.data.company),
      title: cleanOptional(parsed.data.title),
      status: "NEW",
    },
  });

  revalidatePath("/leads");
  revalidatePath("/dashboard");

  return { success: "Lead added." };
}

export async function importLeadsCsvAction(
  _prevState: LeadActionState,
  formData: FormData,
): Promise<LeadActionState> {
  const { workspace } = await requireAuth();

  const csvFile = formData.get("csvFile");

  if (!(csvFile instanceof File)) {
    return { error: "Upload a valid CSV file." };
  }

  const csvText = await csvFile.text();
  const parsed = parseCsvRows(csvText);

  if (parsed.rows.length === 0) {
    return { error: "No valid rows found. Include at least name and email columns." };
  }

  const incomingEmails = parsed.rows.map((row) => row.email);

  const existing = await prisma.lead.findMany({
    where: {
      workspaceId: workspace.id,
      email: {
        in: incomingEmails,
      },
    },
    select: {
      email: true,
    },
  });

  const existingEmailSet = new Set(existing.map((lead) => lead.email.toLowerCase()));

  const rowsToInsert = parsed.rows.filter((row) => !existingEmailSet.has(row.email));

  if (rowsToInsert.length > 0) {
    await prisma.lead.createMany({
      data: rowsToInsert.map((row) => ({
        workspaceId: workspace.id,
        fullName: row.fullName,
        email: row.email,
        company: row.company,
        title: row.title,
        website: row.website,
        linkedinUrl: row.linkedinUrl,
        notes: row.notes,
        status: "NEW",
      })),
    });
  }

  const skipped = parsed.invalidRows + (parsed.rows.length - rowsToInsert.length);

  revalidatePath("/leads");
  revalidatePath("/dashboard");

  return {
    success: `Imported ${rowsToInsert.length} lead(s). Skipped ${skipped} row(s).`,
  };
}

export async function updateLeadStatusAction(formData: FormData) {
  const { workspace } = await requireAuth();

  const parsed = updateStatusSchema.safeParse({
    leadId: formData.get("leadId"),
    status: formData.get("status"),
  });

  if (!parsed.success) {
    return;
  }

  const status = parsed.data.status.toUpperCase();

  if (!leadStatusSet.has(status)) {
    return;
  }

  await prisma.lead.updateMany({
    where: {
      id: parsed.data.leadId,
      workspaceId: workspace.id,
    },
    data: {
      status: status as LeadStatusValue,
    },
  });

  revalidatePath("/leads");
  revalidatePath("/dashboard");
}

export async function deleteLeadAction(formData: FormData) {
  const { workspace } = await requireAuth();

  const parsed = deleteLeadSchema.safeParse({
    leadId: formData.get("leadId"),
  });

  if (!parsed.success) {
    return;
  }

  await prisma.lead.deleteMany({
    where: {
      id: parsed.data.leadId,
      workspaceId: workspace.id,
    },
  });

  revalidatePath("/leads");
  revalidatePath("/dashboard");
}