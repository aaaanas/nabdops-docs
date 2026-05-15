import { Inject, Injectable } from "@nestjs/common";
import { DashboardService } from "../dashboard/dashboard.service";
import { WhatsappMessageDto } from "./dto/whatsapp-message.dto";

@Injectable()
export class AiService {
  constructor(
    @Inject(DashboardService)
    private readonly dashboardService: DashboardService
  ) {}

  chat(question: string) {
    const summary = this.dashboardService.getSummary();
    const topAction = summary.priorityActions[0];

    return {
      question,
      answer: `أهم إجراء الآن: ${topAction?.title}. السبب: ${topAction?.impact}.`,
      groundedIn: ["dashboard.summary", "priorityActions"]
    };
  }

  generateWhatsappMessage(dto: WhatsappMessageDto) {
    return {
      channel: "whatsapp",
      segment: dto.customerSegment,
      message: `مرحبا، لدينا عرض خاص لك: ${dto.offer}. يسعدنا خدمتك في متجر الرياض.`
    };
  }

  weeklySummary() {
    const summary = this.dashboardService.getSummary();

    return {
      headline: "المبيعات مستقرة مع حاجة عاجلة لمعالجة المخزون والشحنات المتأخرة.",
      metrics: summary.metrics,
      actions: summary.priorityActions
    };
  }
}
