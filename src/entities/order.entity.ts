import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, CreateDateColumn } from 'typeorm';
import { User } from './user.entity';
import { OrderItem } from './order-item.entity';

@Entity()
export class Order {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => User, (user) => user.orders, { nullable: true })
  user!: User;

  @OneToMany(() => OrderItem, (item) => item.order, { cascade: true })
  items!: OrderItem[];

  @Column('simple-json', { nullable: true })
  deliveryInfo!: Record<string, unknown>;

  @Column('simple-json', { nullable: true })
  packages!: Record<string, unknown>[];

  @Column('decimal', { default: 0 })
  subtotal!: number;

  @Column('decimal', { default: 0 })
  deliveryFee!: number;

  @Column('decimal')
  total!: number;

  @Column({ default: 'pending' })
  status!: string;

  @CreateDateColumn()
  createdAt!: Date;
}
