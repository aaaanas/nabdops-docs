import { Injectable, NotFoundException } from "@nestjs/common";
import { demoProducts } from "../../demo/operations-data";

@Injectable()
export class ProductsService {
  findAll() {
    return demoProducts;
  }

  findOne(id: string) {
    const product = demoProducts.find((item) => item.id === id);
    if (!product) {
      throw new NotFoundException("Product not found");
    }

    return product;
  }

  getForecast(id: string) {
    const product = this.findOne(id);
    const dailyDemand = product.sku === "SKU-KSA-118" ? 15 : 4;

    return {
      productId: product.id,
      sku: product.sku,
      currentStock: product.stockQuantity,
      dailyDemand,
      daysRemaining: Math.max(0, Math.floor(product.stockQuantity / dailyDemand)),
      recommendation:
        product.stockQuantity < dailyDemand * 5
          ? "إعادة الطلب خلال 24 ساعة"
          : "المخزون ضمن المستوى المقبول"
    };
  }
}
