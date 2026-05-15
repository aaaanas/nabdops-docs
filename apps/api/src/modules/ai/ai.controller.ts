import { Body, Controller, Inject, Post } from "@nestjs/common";
import { ok } from "../../common/api-response";
import { AiChatDto } from "./dto/ai-chat.dto";
import { WhatsappMessageDto } from "./dto/whatsapp-message.dto";
import { AiService } from "./ai.service";

@Controller("ai")
export class AiController {
  constructor(
    @Inject(AiService)
    private readonly aiService: AiService
  ) {}

  @Post("chat")
  chat(@Body() dto: AiChatDto) {
    return ok(this.aiService.chat(dto.question));
  }

  @Post("generate-whatsapp-message")
  generateWhatsappMessage(@Body() dto: WhatsappMessageDto) {
    return ok(this.aiService.generateWhatsappMessage(dto));
  }

  @Post("weekly-summary")
  weeklySummary() {
    return ok(this.aiService.weeklySummary());
  }
}
