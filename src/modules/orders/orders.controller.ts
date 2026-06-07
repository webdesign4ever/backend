import { Controller, Post, Body, Get, Param, NotFoundException } from '@nestjs/common';
import {
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { OrdersService } from './orders.service';
import { CreateOrderDto, OrderResponseDto } from './dto/order.dto';

@ApiTags('Orders')
@Controller('orders')
export class OrdersController {
  constructor(private ordersService: OrdersService) {}

  @Post()
  @ApiOperation({ summary: 'Create a checkout order' })
  @ApiCreatedResponse({ description: 'Order created successfully.', type: OrderResponseDto })
  create(@Body() body: CreateOrderDto) {
    return this.ordersService.create(body);
  }

  @Get('user/:id')
  @ApiOperation({ summary: 'List orders for a user' })
  @ApiParam({ name: 'id', example: 1, type: Number })
  @ApiOkResponse({ description: 'User orders returned successfully.', type: [OrderResponseDto] })
  listForUser(@Param('id') id: string) {
    return this.ordersService.listForUser(parseInt(id, 10));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get an order by id' })
  @ApiParam({ name: 'id', example: 1, type: Number })
  @ApiOkResponse({ description: 'Order returned successfully.', type: OrderResponseDto })
  @ApiNotFoundResponse({ description: 'Order not found.' })
  async get(@Param('id') id: string) {
    const order = await this.ordersService.findOne(parseInt(id, 10));
    if (!order) throw new NotFoundException();
    return order;
  }
}
