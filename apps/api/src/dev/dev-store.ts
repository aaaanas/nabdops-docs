import { randomUUID } from "crypto";

export type DevUser = {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  createdAt: Date;
  updatedAt: Date;
};

export type DevWorkspace = {
  id: string;
  name: string;
  ownerId: string;
  currency: string;
  timezone: string;
  businessType: string;
  createdAt: Date;
  updatedAt: Date;
};

type DevWorkspaceMember = {
  id: string;
  workspaceId: string;
  userId: string;
  role: "OWNER" | "ADMIN" | "MEMBER" | "VIEWER";
  createdAt: Date;
};

const users: DevUser[] = [];
const workspaces: DevWorkspace[] = [];
const workspaceMembers: DevWorkspaceMember[] = [];

export function isDatabaseUnavailable(error: unknown): boolean {
  const code =
    typeof error === "object" && error !== null && "code" in error
      ? String((error as { code?: unknown }).code)
      : "";
  const message = error instanceof Error ? `${error.name} ${error.message}` : String(error);

  return (
    code === "P1001" ||
    code === "ECONNREFUSED" ||
    message.includes("P1001") ||
    message.includes("Can't reach database server") ||
    message.includes("ECONNREFUSED") ||
    message.includes("connect ECONNREFUSED")
  );
}

export const devStore = {
  findUserByEmail(email: string) {
    return users.find((user) => user.email === email) ?? null;
  },

  findUserById(id: string) {
    return users.find((user) => user.id === id) ?? null;
  },

  createUser(input: { name: string; email: string; passwordHash: string }) {
    const now = new Date();
    const user: DevUser = {
      id: `dev_user_${randomUUID()}`,
      name: input.name,
      email: input.email,
      passwordHash: input.passwordHash,
      createdAt: now,
      updatedAt: now
    };

    users.push(user);
    return user;
  },

  createWorkspace(input: {
    ownerId: string;
    name: string;
    businessType: string;
    currency: string;
    timezone: string;
  }) {
    const now = new Date();
    const workspace: DevWorkspace = {
      id: `dev_workspace_${randomUUID()}`,
      ownerId: input.ownerId,
      name: input.name,
      businessType: input.businessType,
      currency: input.currency,
      timezone: input.timezone,
      createdAt: now,
      updatedAt: now
    };

    workspaces.push(workspace);
    workspaceMembers.push({
      id: `dev_member_${randomUUID()}`,
      workspaceId: workspace.id,
      userId: input.ownerId,
      role: "OWNER",
      createdAt: now
    });

    return workspace;
  },

  findWorkspacesForUser(userId: string) {
    const workspaceIds = workspaceMembers
      .filter((member) => member.userId === userId)
      .map((member) => member.workspaceId);

    return workspaces.filter((workspace) => workspaceIds.includes(workspace.id));
  },

  findWorkspaceForUser(userId: string, workspaceId: string) {
    const hasAccess = workspaceMembers.some(
      (member) => member.userId === userId && member.workspaceId === workspaceId
    );

    if (!hasAccess) {
      return null;
    }

    return workspaces.find((workspace) => workspace.id === workspaceId) ?? null;
  },

  updateWorkspace(
    userId: string,
    workspaceId: string,
    input: Partial<Pick<DevWorkspace, "name" | "businessType" | "currency" | "timezone">>
  ) {
    const workspace = this.findWorkspaceForUser(userId, workspaceId);

    if (!workspace) {
      return null;
    }

    Object.assign(workspace, input, { updatedAt: new Date() });
    return workspace;
  }
};
