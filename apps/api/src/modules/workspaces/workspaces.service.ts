import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import { devStore, isDatabaseUnavailable } from "../../dev/dev-store";
import { PrismaService } from "../../prisma/prisma.service";
import { CreateWorkspaceDto } from "./dto/create-workspace.dto";

@Injectable()
export class WorkspacesService {
  constructor(@Inject(PrismaService) private readonly prisma: PrismaService) {}

  async create(ownerId: string, dto: CreateWorkspaceDto) {
    try {
      return await this.prisma.workspace.create({
        data: {
          name: dto.name.trim(),
          currency: dto.currency ?? "SAR",
          timezone: dto.timezone ?? "Asia/Riyadh",
          businessType: dto.businessType,
          ownerId,
          members: {
            create: {
              userId: ownerId,
              role: "OWNER"
            }
          }
        }
      });
    } catch (error) {
      if (isDatabaseUnavailable(error)) {
        return devStore.createWorkspace({
          ownerId,
          name: dto.name.trim(),
          currency: dto.currency ?? "SAR",
          timezone: dto.timezone ?? "Asia/Riyadh",
          businessType: dto.businessType
        });
      }

      throw error;
    }
  }

  async findAll(userId: string) {
    try {
      return await this.prisma.workspace.findMany({
        where: {
          members: {
            some: {
              userId
            }
          }
        },
        orderBy: {
          createdAt: "asc"
        }
      });
    } catch (error) {
      if (isDatabaseUnavailable(error)) {
        return devStore.findWorkspacesForUser(userId);
      }

      throw error;
    }
  }

  async findOne(userId: string, id: string) {
    try {
      const workspace = await this.prisma.workspace.findFirst({
        where: {
          id,
          members: {
            some: {
              userId
            }
          }
        }
      });

      if (!workspace) {
        throw new NotFoundException("Workspace not found");
      }

      return workspace;
    } catch (error) {
      if (isDatabaseUnavailable(error)) {
        const workspace = devStore.findWorkspaceForUser(userId, id);

        if (!workspace) {
          throw new NotFoundException("Workspace not found");
        }

        return workspace;
      }

      throw error;
    }
  }

  async update(userId: string, id: string, dto: Partial<CreateWorkspaceDto>) {
    try {
      await this.findOne(userId, id);

      return await this.prisma.workspace.update({
        where: {
          id
        },
        data: {
          name: dto.name?.trim(),
          businessType: dto.businessType,
          currency: dto.currency,
          timezone: dto.timezone
        }
      });
    } catch (error) {
      if (isDatabaseUnavailable(error)) {
        const workspace = devStore.updateWorkspace(userId, id, {
          name: dto.name?.trim(),
          businessType: dto.businessType,
          currency: dto.currency,
          timezone: dto.timezone
        });

        if (!workspace) {
          throw new NotFoundException("Workspace not found");
        }

        return workspace;
      }

      throw error;
    }
  }
}
