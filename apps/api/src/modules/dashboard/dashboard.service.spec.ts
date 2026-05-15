import { describe, expect, it } from "vitest";
import { DashboardService } from "./dashboard.service";

describe("DashboardService", () => {
  it("returns a workspace-scoped operational summary", () => {
    const service = new DashboardService();
    const summary = service.getSummary();

    expect(summary.workspace.id).toBeTruthy();
    expect(summary.metrics.length).toBeGreaterThan(0);
    expect(summary.priorityActions.length).toBeGreaterThan(0);
  });
});
