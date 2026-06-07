import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateProductDto {
  @ApiProperty({ example: 'Chicken Biryani' })
  name!: string;

  @ApiProperty({ example: 'Aromatic rice with spiced chicken.' })
  description!: string;

  @ApiProperty({ example: 'Rice' })
  category!: string;

  @ApiProperty({ example: 899.99 })
  price!: number;

  @ApiPropertyOptional({
    description: 'Image URL. Use this for JSON requests; multipart requests can upload the image file instead.',
    example: 'https://example.com/images/chicken-biryani.jpg',
  })
  image?: string;
}

export class ProductResponseDto {
  @ApiProperty({ example: 1 })
  id!: number;

  @ApiProperty({ description: 'String id used by the current React cart state.', example: '1' })
  _id!: string;

  @ApiProperty({ example: 'Chicken Biryani' })
  name!: string;

  @ApiPropertyOptional({ example: 'Aromatic rice with spiced chicken.' })
  description?: string;

  @ApiProperty({ example: 899.99 })
  price!: number;

  @ApiPropertyOptional({ example: 'Rice' })
  category?: string;

  @ApiPropertyOptional({ example: 'http://localhost:3000/uploads/product-image.jpg' })
  image?: string;
}
