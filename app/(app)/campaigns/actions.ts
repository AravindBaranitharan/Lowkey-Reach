"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { CAMPAIGN_STATUSES, STEP_TYPES } from "@/app/(app)/campaigns/constants";
import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth/require-auth";

const campaignStatusSet = new Set<string>(CAMPAIGN_STATUSES);
const stepTypeSet = new Set<string>(STEP_TYPES);

const createCampaignSchema = z.object({
  name: z.string().trim().min(2, "Campaign name must be at least 2 characters."),
  goal: z.string().trim().max(220, "Goal must be 220 characters or fewer.").optional(),
});

const updateCampaignStatusSchema = z.object({
  campaignId: z.string().min(1),
  status: z.string().min(1),
});

const addSequenceStepSchema = z.object({
  campaignId: z.string().min(1),
  type: z.string().min(1),
  subject: z.string().trim().max(160, "Subject too long.").optional(),
  bodyTemplate: z.string().trim().min(10, "Message body must be at least 10 characters."),
  delayHours: z.coerce.number().int().min(0).max(720),
});

const deleteSequenceStepSchema = z.object({
  stepId: z.string().min(1),
});

const deleteCampaignSchema = z.object({
  campaignId: z.string().min(1),
});

function cleanOptional(value: string | undefined) {
  if (!value) {
    return undefined;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

function revalidateCampaignViews() {
  revalidatePath("/campaigns");
  revalidatePath("/dashboard");
}

export async function createCampaignAction(formData: FormData) {
  const { workspace, user } = await requireAuth();

  const parsed = createCampaignSchema.safeParse({
    name: formData.get("name"),
    goal: formData.get("goal") ?? undefined,
  });

  if (!parsed.success) {
    return;
  }

  await prisma.campaign.create({
    data: {
      workspaceId: workspace.id,
      createdById: user.id,
      name: parsed.data.name,
      goal: cleanOptional(parsed.data.goal),
      status: "DRAFT",
    },
  });

  revalidateCampaignViews();
}

export async function updateCampaignStatusAction(formData: FormData) {
  const { workspace } = await requireAuth();

  const parsed = updateCampaignStatusSchema.safeParse({
    campaignId: formData.get("campaignId"),
    status: formData.get("status"),
  });

  if (!parsed.success) {
    return;
  }

  const status = parsed.data.status.toUpperCase();

  if (!campaignStatusSet.has(status)) {
    return;
  }

  await prisma.campaign.updateMany({
    where: {
      id: parsed.data.campaignId,
      workspaceId: workspace.id,
    },
    data: {
      status,
    },
  });

  revalidateCampaignViews();
}

export async function addSequenceStepAction(formData: FormData) {
  const { workspace } = await requireAuth();

  const parsed = addSequenceStepSchema.safeParse({
    campaignId: formData.get("campaignId"),
    type: formData.get("type"),
    subject: formData.get("subject") ?? undefined,
    bodyTemplate: formData.get("bodyTemplate"),
    delayHours: formData.get("delayHours"),
  });

  if (!parsed.success) {
    return;
  }

  const stepType = parsed.data.type.toUpperCase();

  if (!stepTypeSet.has(stepType)) {
    return;
  }

  const campaign = await prisma.campaign.findFirst({
    where: {
      id: parsed.data.campaignId,
      workspaceId: workspace.id,
    },
    select: { id: true },
  });

  if (!campaign) {
    return;
  }

  const stopOnReply = formData.get("stopOnReply") === "on";

  await prisma.$transaction(async (tx) => {
    const maxOrder = await tx.sequenceStep.aggregate({
      where: { campaignId: campaign.id },
      _max: { stepOrder: true },
    });

    const nextStepOrder = (maxOrder._max.stepOrder ?? 0) + 1;

    await tx.sequenceStep.create({
      data: {
        campaignId: campaign.id,
        stepOrder: nextStepOrder,
        type: stepType,
        subject: cleanOptional(parsed.data.subject),
        bodyTemplate: parsed.data.bodyTemplate,
        delayHours: parsed.data.delayHours,
        stopOnReply,
      },
    });
  });

  revalidateCampaignViews();
}

export async function deleteSequenceStepAction(formData: FormData) {
  const { workspace } = await requireAuth();

  const parsed = deleteSequenceStepSchema.safeParse({
    stepId: formData.get("stepId"),
  });

  if (!parsed.success) {
    return;
  }

  const step = await prisma.sequenceStep.findFirst({
    where: {
      id: parsed.data.stepId,
      campaign: {
        workspaceId: workspace.id,
      },
    },
    select: {
      id: true,
      campaignId: true,
    },
  });

  if (!step) {
    return;
  }

  await prisma.$transaction(async (tx) => {
    await tx.sequenceStep.delete({ where: { id: step.id } });

    const remainingSteps = await tx.sequenceStep.findMany({
      where: { campaignId: step.campaignId },
      orderBy: { stepOrder: "asc" },
      select: { id: true },
    });

    for (let index = 0; index < remainingSteps.length; index += 1) {
      await tx.sequenceStep.update({
        where: { id: remainingSteps[index].id },
        data: { stepOrder: index + 1 },
      });
    }
  });

  revalidateCampaignViews();
}

export async function deleteCampaignAction(formData: FormData) {
  const { workspace } = await requireAuth();

  const parsed = deleteCampaignSchema.safeParse({
    campaignId: formData.get("campaignId"),
  });

  if (!parsed.success) {
    return;
  }

  const campaign = await prisma.campaign.findFirst({
    where: {
      id: parsed.data.campaignId,
      workspaceId: workspace.id,
    },
    select: { id: true },
  });

  if (!campaign) {
    return;
  }

  await prisma.$transaction(async (tx) => {
    await tx.sendEvent.deleteMany({
      where: {
        campaignLead: {
          campaignId: campaign.id,
        },
      },
    });

    await tx.replyEvent.deleteMany({
      where: {
        campaignLead: {
          campaignId: campaign.id,
        },
      },
    });

    await tx.meetingEvent.deleteMany({
      where: {
        campaignLead: {
          campaignId: campaign.id,
        },
      },
    });

    await tx.generatedMessage.deleteMany({
      where: {
        campaignId: campaign.id,
      },
    });

    await tx.campaignLead.deleteMany({
      where: {
        campaignId: campaign.id,
      },
    });

    await tx.sequenceStep.deleteMany({
      where: {
        campaignId: campaign.id,
      },
    });

    await tx.campaign.delete({
      where: {
        id: campaign.id,
      },
    });
  });

  revalidateCampaignViews();
}