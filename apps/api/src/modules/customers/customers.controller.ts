import { Controller, Get, Inject, Param } from "@nestjs/common";
import { ok } from "../../common/api-response";
import { CustomersService } from "./customers.service";

@Controller("customers")
export class CustomersController {
  constructor(
    @Inject(CustomersService)
    private readonly customersService: CustomersService
  ) {}

  @Get()
  findAll() {
    return ok(this.customersService.findAll());
  }

  @Get("segments/inactive")
  findInactive() {
    return ok(this.customersService.findInactive());
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return ok(this.customersService.findOne(id));
  }
}
