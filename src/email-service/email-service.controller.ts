import { Controller, Get } from '@nestjs/common';
import { EmailService } from './email-service.service';

@Controller('email-service')
export class EmailServiceController {
  constructor(private readonly emailService: EmailService) {}
  @Get('mailStatus')
  getEmailStatus() {
    return this.emailService.sendEmail('order');
  }
}
