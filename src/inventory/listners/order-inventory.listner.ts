import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { OrderCreatedEvent } from 'src/order-product/events/order-created.event';
import { InventoryService } from '../inventory.service';

@Injectable()
export class OrderInventorylListener {
  constructor(private readonly inventoryService: InventoryService) {}

  @OnEvent('order.created')
  handleOrderCreatedInventory(payload: OrderCreatedEvent) {
    this.inventoryService.getInventoryDetails(payload.name);
    console.log(`Updating inventory for order: ${payload.name}`);
    return { message: `Updating inventory for order: ${payload.name}` };
  }
}
