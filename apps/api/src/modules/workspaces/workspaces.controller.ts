import {
  Body,
  Controller,
  Get,
  Inject,
  Param,
  Patch,
  Post,
  UseGuards
} from "@nestjs/common";
import { ok } from "../../common/api-response";
import { AuthGuard } from "../auth/auth.guard";
import { CurrentUser } from "../auth/current-user.decorator";
import type { AuthenticatedUser } from "../auth/auth.types";
import { CreateWorkspaceDto } from "./dto/create-workspace.dto";
import { WorkspacesService } from "./workspaces.service";

@UseGuards(AuthGuard)
@Controller("workspaces")
export class WorkspacesController {
  constructor(
    @Inject(WorkspacesService)
    private readonly workspacesService: WorkspacesService
  ) {}

  @Post()
  async create(@CurrentUser() user: AuthenticatedUser, @Body() dto: CreateWorkspaceDto) {
    return ok(await this.workspacesService.create(user.id, dto));
  }

  @Get()
  async findAll(@CurrentUser() user: AuthenticatedUser) {
    return ok(await this.workspacesService.findAll(user.id));
  }

  @Get(":id")
  async findOne(@CurrentUser() user: AuthenticatedUser, @Param("id") id: string) {
    return ok(await this.workspacesService.findOne(user.id, id));
  }

  @Patch(":id")
  async update(
    @CurrentUser() user: AuthenticatedUser,
    @Param("id") id: string,
    @Body() dto: Partial<CreateWorkspaceDto>
  ) {
    return ok(await this.workspacesService.update(user.id, id, dto));
  }
}
