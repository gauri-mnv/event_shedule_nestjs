import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { OrderCreatedEvent } from 'src/order-product/events/order-created.event';
import { EmailService } from '../email-service.service';

@Injectable()
export class OrderEmailListener {
  constructor(private readonly emailService: EmailService) {}

  @OnEvent('order.created')
  handleOrderCreatedEmail(payload: OrderCreatedEvent) {
    this.emailService.sendEmail(payload.name);
    console.log(`Sending email for order: ${payload.name}`);
  }
}
