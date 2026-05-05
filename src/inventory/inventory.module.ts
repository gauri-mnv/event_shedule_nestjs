import { Module } from '@nestjs/common';
import { InventoryController } from './inventory.controller';
import { InventoryService } from './inventory.service';
import { OrderInventorylListener } from './listners/order-inventory.listner';

@Module({
  controllers: [InventoryController],
  providers: [InventoryService, OrderInventorylListener],
  exports: [InventoryService],
})
export class InventoryModule {}
