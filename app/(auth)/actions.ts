"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { createSlug } from "@/lib/slug";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import { clearSessionCookie, setSessionCookie } from "@/lib/auth/session";

type AuthActionState = {
  error?: string;
};

const signUpSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters."),
  email: z.string().trim().email("Enter a valid email address."),
  password: z.string().min(8, "Password must be at least 8 characters."),
  workspaceName: z.string().trim().min(2, "Workspace name must be at least 2 characters."),
});

const signInSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  password: z.string().min(1, "Password is required."),
});

async function getUniqueWorkspaceSlug(workspaceName: string) {
  const base = createSlug(workspaceName);
  let candidate = base;
  let suffix = 1;

  while (true) {
    const existing = await prisma.workspace.findUnique({ where: { slug: candidate } });

    if (!existing) {
      return candidate;
    }

    candidate = `${base}-${suffix}`;
    suffix += 1;
  }
}

export async function signUpAction(
  _prevState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const parsed = signUpSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
    workspaceName: formData.get("workspaceName"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Unable to create account." };
  }

  const { name, email, password, workspaceName } = parsed.data;
  const normalizedEmail = email.toLowerCase();

  const existingUser = await prisma.user.findUnique({
    where: { email: normalizedEmail },
  });

  if (existingUser) {
    return { error: "An account with this email already exists." };
  }

  const passwordHash = await hashPassword(password);
  const workspaceSlug = await getUniqueWorkspaceSlug(workspaceName);

  const { user, workspace } = await prisma.$transaction(async (tx) => {
    const createdUser = await tx.user.create({
      data: {
        name,
        email: normalizedEmail,
        passwordHash,
      },
    });

    const createdWorkspace = await tx.workspace.create({
      data: {
        name: workspaceName,
        slug: workspaceSlug,
        createdById: createdUser.id,
      },
    });

    await tx.workspaceMember.create({
      data: {
        userId: createdUser.id,
        workspaceId: createdWorkspace.id,
        role: "OWNER",
      },
    });

    return {
      user: createdUser,
      workspace: createdWorkspace,
    };
  });

  setSessionCookie({
    userId: user.id,
    email: user.email,
    workspaceId: workspace.id,
  });

  redirect("/dashboard");
}

export async function signInAction(
  _prevState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const parsed = signInSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid sign in details." };
  }

  const { email, password } = parsed.data;
  const normalizedEmail = email.toLowerCase();

  const user = await prisma.user.findUnique({
    where: { email: normalizedEmail },
    include: {
      memberships: {
        include: {
          workspace: true,
        },
        orderBy: {
          joinedAt: "asc",
        },
      },
    },
  });

  if (!user) {
    return { error: "No account found for this email." };
  }

  const validPassword = await verifyPassword(password, user.passwordHash);

  if (!validPassword) {
    return { error: "Incorrect password." };
  }

  const firstMembership = user.memberships[0];

  if (!firstMembership) {
    return { error: "This account does not belong to any workspace." };
  }

  setSessionCookie({
    userId: user.id,
    email: user.email,
    workspaceId: firstMembership.workspaceId,
  });

  redirect("/dashboard");
}

export async function signOutAction() {
  clearSessionCookie();
  redirect("/sign-in");
}

export type { AuthActionState };
