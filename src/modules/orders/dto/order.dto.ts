import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ProductResponseDto } from '../../products/dto/product.dto';
import { UserResponseDto } from '../../users/dto/user.dto';

export class OrderUserInputDto {
  @ApiProperty({ example: 1 })
  id!: number;
}

export class DeliveryInfoDto {
  @ApiProperty({ example: 'Ali' })
  firstName!: string;

  @ApiProperty({ example: 'Khan' })
  lastName!: string;

  @ApiProperty({ example: 'customer@example.com' })
  email!: string;

  @ApiProperty({ example: 'Street 12, House 4' })
  street!: string;

  @ApiProperty({ example: 'Karachi' })
  city!: string;

  @ApiProperty({ example: 'Sindh' })
  state!: string;

  @ApiProperty({ example: '75500' })
  zipCode!: string;

  @ApiProperty({ example: 'Pakistan' })
  country!: string;

  @ApiProperty({ example: '+923001234567' })
  phone!: string;
}

export class CreateOrderItemDto {
  @ApiPropertyOptional({ description: 'Numeric backend product id.', example: 1 })
  productId?: number;

  @ApiPropertyOptional({ description: 'Legacy relation format also accepted.', example: { id: 1 } })
  product?: { id: number };

  @ApiPropertyOptional({ description: 'Snapshot name for package/manual items.', example: 'Chicken Biryani' })
  productName?: string;

  @ApiProperty({ example: 2 })
  quantity!: number;

  @ApiProperty({ example: 899.99 })
  price!: number;
}

export class OrderPackageItemDto {
  @ApiProperty({ example: 'item1' })
  id!: string;

  @ApiProperty({ example: 'Biryani (Chicken/Mutton)' })
  name!: string;

  @ApiProperty({ example: 2000 })
  price!: number;

  @ApiProperty({ example: 1 })
  quantity!: number;
}

export class OrderPackageDto {
  @ApiProperty({ example: 'package_1_1710000000000' })
  id!: string;

  @ApiProperty({ example: 'Package 1' })
  packageName!: string;

  @ApiProperty({ example: 1 })
  packageId!: number;

  @ApiProperty({ example: 10 })
  people!: number;

  @ApiProperty({ type: [OrderPackageItemDto] })
  items!: OrderPackageItemDto[];

  @ApiProperty({ example: 15000 })
  totalPrice!: number;

  @ApiPropertyOptional({ example: 15000 })
  originalPrice?: number;

  @ApiPropertyOptional({ example: false })
  isCustomized?: boolean;
}

export class CreateOrderDto {
  @ApiPropertyOptional({ type: OrderUserInputDto })
  user?: OrderUserInputDto;

  @ApiPropertyOptional({ type: DeliveryInfoDto })
  deliveryInfo?: DeliveryInfoDto;

  @ApiPropertyOptional({ type: [CreateOrderItemDto], default: [] })
  items?: CreateOrderItemDto[];

  @ApiPropertyOptional({ type: [OrderPackageDto], default: [] })
  packages?: OrderPackageDto[];

  @ApiPropertyOptional({ example: 1799.98 })
  subtotal?: number;

  @ApiPropertyOptional({ example: 2 })
  deliveryFee?: number;

  @ApiProperty({ example: 1801.98 })
  total!: number;

  @ApiPropertyOptional({ example: 'pending', default: 'pending' })
  status?: string;
}

export class OrderItemResponseDto {
  @ApiProperty({ example: 1 })
  id!: number;

  @ApiPropertyOptional({ type: ProductResponseDto })
  product?: ProductResponseDto;

  @ApiPropertyOptional({ example: 'Chicken Biryani' })
  productName?: string;

  @ApiProperty({ example: 2 })
  quantity!: number;

  @ApiProperty({ example: 899.99 })
  price!: number;
}

export class OrderResponseDto {
  @ApiProperty({ example: 1 })
  id!: number;

  @ApiPropertyOptional({ type: UserResponseDto })
  user?: UserResponseDto;

  @ApiPropertyOptional({ type: DeliveryInfoDto })
  deliveryInfo?: DeliveryInfoDto;

  @ApiProperty({ type: [OrderItemResponseDto] })
  items!: OrderItemResponseDto[];

  @ApiPropertyOptional({ type: [OrderPackageDto] })
  packages?: OrderPackageDto[];

  @ApiProperty({ example: 1799.98 })
  subtotal!: number;

  @ApiProperty({ example: 2 })
  deliveryFee!: number;

  @ApiProperty({ example: 1801.98 })
  total!: number;

  @ApiProperty({ example: 'pending' })
  status!: string;

  @ApiProperty({ example: '2026-06-07T17:00:00.000Z' })
  createdAt!: Date;
}
