import { Injectable } from "@nestjs/common";
import {
  demoActions,
  demoAlerts,
  demoMetrics,
  demoOrders,
  demoRisks,
  demoSales,
  demoWorkspace
} from "../../demo/operations-data";

@Injectable()
export class DashboardService {
  getSummary() {
    return {
      workspace: demoWorkspace,
      metrics: demoMetrics,
      priorityActions: demoActions,
      risks: demoRisks,
      sales: demoSales,
      recentOrders: demoOrders,
      alerts: demoAlerts
    };
  }

  getSales() {
    return demoSales;
  }

  getRecommendations() {
    return demoActions.map((action) => ({
      id: action.id,
      title: action.title,
      priority: action.priority,
      impact: action.impact
    }));
  }
}
