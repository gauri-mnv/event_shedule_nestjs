import { Body, Controller, Post } from '@nestjs/common';
import { OrderProductService } from './order-product.service';
import { CreateOrderDto } from './dto/create-orderDto';

@Controller('order-product')
export class OrderProductController {
  constructor(private readonly orderProductService: OrderProductService) {}

  @Post('createOrder')
  create(@Body() createOrderDto: CreateOrderDto) {
    return this.orderProductService.create(createOrderDto);
  }
}
