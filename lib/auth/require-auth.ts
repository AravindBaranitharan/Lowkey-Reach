import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth/session";

export async function requireAuth() {
  const session = getSession();

  if (!session) {
    redirect("/sign-in");
  }

  const user = await prisma.user.findUnique({
    where: { id: session.userId },
    include: {
      memberships: {
        include: {
          workspace: true,
        },
      },
    },
  });

  if (!user || user.memberships.length === 0) {
    redirect("/sign-in");
  }

  const workspaceFromSession = user.memberships.find(
    (membership) => membership.workspaceId === session.workspaceId,
  );

  const activeMembership = workspaceFromSession ?? user.memberships[0];

  return {
    session,
    user,
    activeMembership,
    workspace: activeMembership.workspace,
  };
}
