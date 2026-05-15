import { Controller, Get, Inject, Param, Patch } from "@nestjs/common";
import { ok } from "../../common/api-response";
import { AlertsService } from "./alerts.service";

@Controller("alerts")
export class AlertsController {
  constructor(
    @Inject(AlertsService)
    private readonly alertsService: AlertsService
  ) {}

  @Get()
  findAll() {
    return ok(this.alertsService.findAll());
  }

  @Patch(":id/complete")
  complete(@Param("id") id: string) {
    return ok(this.alertsService.complete(id));
  }

  @Patch(":id/archive")
  archive(@Param("id") id: string) {
    return ok(this.alertsService.archive(id));
  }
}
