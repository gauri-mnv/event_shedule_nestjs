import { Module } from '@nestjs/common';
import { EmailServiceController } from './email-service.controller';
import { EmailService } from './email-service.service';
import { OrderEmailListener } from './listners/order-email.listner';

@Module({
  controllers: [EmailServiceController],
  providers: [EmailService, OrderEmailListener],
  exports: [EmailService],
})
export class EmailServiceModule {}
