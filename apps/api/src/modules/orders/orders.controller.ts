import { Body, Controller, Get, Inject, Param, Patch } from "@nestjs/common";
import { ok } from "../../common/api-response";
import { UpdateOrderNotesDto } from "./dto/update-order-notes.dto";
import { OrdersService } from "./orders.service";

@Controller("orders")
export class OrdersController {
  constructor(
    @Inject(OrdersService)
    private readonly ordersService: OrdersService
  ) {}

  @Get()
  findAll() {
    return ok(this.ordersService.findAll());
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return ok(this.ordersService.findOne(id));
  }

  @Patch(":id/notes")
  updateNotes(@Param("id") id: string, @Body() dto: UpdateOrderNotesDto) {
    return ok(this.ordersService.updateNotes(id, dto.notes));
  }
}
