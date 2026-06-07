import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Order } from './order.entity';
import { Product } from './product.entity';

@Entity()
export class OrderItem {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => Order, (order) => order.items)
  order!: Order;

  @ManyToOne(() => Product, { nullable: true })
  product!: Product;

  @Column({ nullable: true })
  productName!: string;

  @Column('int')
  quantity!: number;

  @Column('decimal')
  price!: number;
}
