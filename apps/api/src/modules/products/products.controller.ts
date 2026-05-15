import { Controller, Get, Inject, Param } from "@nestjs/common";
import { ok } from "../../common/api-response";
import { ProductsService } from "./products.service";

@Controller("products")
export class ProductsController {
  constructor(
    @Inject(ProductsService)
    private readonly productsService: ProductsService
  ) {}

  @Get()
  findAll() {
    return ok(this.productsService.findAll());
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return ok(this.productsService.findOne(id));
  }

  @Get(":id/forecast")
  getForecast(@Param("id") id: string) {
    return ok(this.productsService.getForecast(id));
  }
}
