import { Controller, Get, Inject } from "@nestjs/common";
import { ok } from "../../common/api-response";
import { DashboardService } from "./dashboard.service";

@Controller("dashboard")
export class DashboardController {
  constructor(
    @Inject(DashboardService)
    private readonly dashboardService: DashboardService
  ) {}

  @Get("summary")
  getSummary() {
    return ok(this.dashboardService.getSummary());
  }

  @Get("sales")
  getSales() {
    return ok(this.dashboardService.getSales());
  }

  @Get("recommendations")
  getRecommendations() {
    return ok(this.dashboardService.getRecommendations());
  }
}
