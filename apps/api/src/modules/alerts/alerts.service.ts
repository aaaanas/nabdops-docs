import { Injectable, NotFoundException } from "@nestjs/common";
import { demoAlerts } from "../../demo/operations-data";

@Injectable()
export class AlertsService {
  private alerts = demoAlerts.map((alert) => ({ ...alert }));

  findAll() {
    return this.alerts;
  }

  complete(id: string) {
    const alert = this.findOne(id);
    alert.status = "COMPLETED";
    return alert;
  }

  archive(id: string) {
    const alert = this.findOne(id);
    alert.status = "ARCHIVED";
    return alert;
  }

  private findOne(id: string) {
    const alert = this.alerts.find((item) => item.id === id);
    if (!alert) {
      throw new NotFoundException("Alert not found");
    }

    return alert;
  }
}
