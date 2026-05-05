import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseService } from './database/database.service';
import { DatabaseController } from './database/database.controller';
import { DatabaseModule } from './database/database.module';
import { OrderProductController } from './order-product/order-product.controller';
import { OrderProductService } from './order-product/order-product.service';
import { OrderProductModule } from './order-product/order-product.module';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { ScheduleModule } from '@nestjs/schedule';

@Module({
  imports: [
    DatabaseModule,
    OrderProductModule,
    EventEmitterModule.forRoot({
      wildcard: false,
      delimiter: '.',
      newListener: false,
      removeListener: false,
      maxListeners: 10,
      verboseMemoryLeak: false,
      ignoreErrors: false,
    }),
    ScheduleModule.forRoot(),
  ],
  controllers: [AppController, DatabaseController, OrderProductController],
  providers: [AppService, DatabaseService, OrderProductService],
})
export class AppModule {}
