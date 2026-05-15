import { Injectable, NotFoundException } from "@nestjs/common";
import { demoCustomers } from "../../demo/operations-data";

@Injectable()
export class CustomersService {
  findAll() {
    return demoCustomers;
  }

  findInactive() {
    return demoCustomers.filter((customer) => customer.lastOrderDate < "2026-05-01");
  }

  findOne(id: string) {
    const customer = demoCustomers.find((item) => item.id === id);
    if (!customer) {
      throw new NotFoundException("Customer not found");
    }

    return customer;
  }
}
