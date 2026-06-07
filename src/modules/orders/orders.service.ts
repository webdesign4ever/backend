import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DeepPartial, Repository } from 'typeorm';
import { Order } from '../../entities/order.entity';
import { CreateOrderDto } from './dto/order.dto';

@Injectable()
export class OrdersService {
  constructor(@InjectRepository(Order) private repo: Repository<Order>) {}

  async create(order: CreateOrderDto) {
    const items = (order.items || []).map((item) => {
      const productId = Number(item.productId || item.product?.id || 0);
      return {
        product: productId ? { id: productId } : undefined,
        productName: item.productName,
        quantity: Number(item.quantity),
        price: Number(item.price),
      };
    });

    const orderToCreate: DeepPartial<Order> = {
      user: order.user?.id ? { id: Number(order.user.id) } : undefined,
      deliveryInfo: order.deliveryInfo as Record<string, unknown> | undefined,
      items,
      packages: (order.packages || []) as unknown as Record<string, unknown>[],
      subtotal: Number(order.subtotal ?? 0),
      deliveryFee: Number(order.deliveryFee ?? 0),
      total: Number(order.total),
      status: order.status || 'pending',
    };

    const savedOrder = await this.repo.save(this.repo.create(orderToCreate));

    return this.findOne(savedOrder.id);
  }

  findOne(id: number) {
    return this.repo.findOne({
      where: { id },
      relations: ['user', 'items', 'items.product'],
    });
  }

  listForUser(userId: number) {
    return this.repo.find({
      where: { user: { id: userId } },
      relations: ['user', 'items', 'items.product'],
      order: { createdAt: 'DESC' },
    });
  }
}
