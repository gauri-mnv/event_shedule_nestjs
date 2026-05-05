/* eslint-disable @typescript-eslint/no-unsafe-call */

import { Injectable, Logger } from '@nestjs/common';
import { CreateUserRequest } from './dto/create-user.request';
import { EventEmitter2, OnEvent } from '@nestjs/event-emitter';
import { UserCreatedEvent } from './events/user-created.event';
import { Cron, CronExpression, SchedulerRegistry } from '@nestjs/schedule';

@Injectable()
export class AppService {
  private readonly logger = new Logger(AppService.name);

  constructor(
    private readonly eventEmitter: EventEmitter2,
    private schedulerRegistry: SchedulerRegistry,
  ) {}

  getHello(): string {
    return 'Hello World!';
  }

  createUser(body: CreateUserRequest) {
    const { email, password } = body;
    this.logger.log(`Creating user: email ${email}, password:${password}`);
    const userId = '123';
    this.eventEmitter.emit('user.created', new UserCreatedEvent(userId, email));
    const establishWsTimeout = setTimeout(
      () => this.establishWsConnection(userId),
      5000,
    );
    this.schedulerRegistry.addTimeout(
      `${userId}_establish_ws`,
      establishWsTimeout,
    );
  }

  private establishWsConnection(userId: string) {
    this.logger.log(`Establishing WS connection for user ${userId}`);
  }

  @OnEvent('user.created')
  welcomeNewUser(payload: UserCreatedEvent) {
    this.logger.log(`Sending welcome email to ${payload.email}`);
  }

  @OnEvent('user.created', { async: true })
  async sendWelcomeGift(payload: UserCreatedEvent) {
    this.logger.log(`Sending welcome gift to ${payload.email}`);
    await new Promise((resolve) => setTimeout(resolve, 3000));
    this.logger.log(`Sent gift to ${payload.email}`);
  }

  @Cron(CronExpression.EVERY_10_SECONDS)
  deleteExpiredUsers() {
    this.logger.log('Deleting expired users');
  }
}
