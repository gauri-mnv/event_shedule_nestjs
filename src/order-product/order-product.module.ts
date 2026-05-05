import { Module } from '@nestjs/common';
import { OrderProductController } from './order-product.controller';
import { OrderProductService } from './order-product.service';
import { EmailServiceModule } from 'src/email-service/email-service.module';
import { InventoryModule } from 'src/inventory/inventory.module';
import { EmailServiceController } from 'src/email-service/email-service.controller';
import { InventoryController } from 'src/inventory/inventory.controller';
import { EmailService } from 'src/email-service/email-service.service';
import { InventoryService } from 'src/inventory/inventory.service';

@Module({
  imports: [EmailServiceModule, InventoryModule],
  controllers: [
    OrderProductController,
    EmailServiceController,
    InventoryController,
  ],
  providers: [OrderProductService, EmailService, InventoryService],
})
export class OrderProductModule {}
