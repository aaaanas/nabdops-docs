import { Injectable, NotFoundException } from "@nestjs/common";
import { demoOrders } from "../../demo/operations-data";

@Injectable()
export class OrdersService {
  private orders = demoOrders.map((order) => ({ ...order, notes: "" }));

  findAll() {
    return this.orders;
  }

  findOne(id: string) {
    const order = this.orders.find((item) => item.id === id);
    if (!order) {
      throw new NotFoundException("Order not found");
    }

    return order;
  }

  updateNotes(id: string, notes: string) {
    const order = this.findOne(id);
    order.notes = notes;
    return order;
  }
}
