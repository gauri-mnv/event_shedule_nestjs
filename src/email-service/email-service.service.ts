import { Injectable } from '@nestjs/common';

@Injectable()
export class EmailService {
  sendEmail(name) {
    console.log(`Email for ${name} has been sent`);
    return { message: `Email for ${name} has been sent` };
  }
}
