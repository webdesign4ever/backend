import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  NotFoundException,
  Param,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import {
  ApiBody,
  ApiConsumes,
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { ProductsService } from './products.service';
import { CreateProductDto, ProductResponseDto } from './dto/product.dto';

@ApiTags('Products')
@Controller('products')
export class ProductsController {
  constructor(private productsService: ProductsService) {}

  @Post()
  @UseInterceptors(FileInterceptor('image', { dest: 'uploads' }))
  @ApiOperation({ summary: 'Create a product or home-chef dish' })
  @ApiConsumes('multipart/form-data', 'application/json')
  @ApiBody({ type: CreateProductDto })
  @ApiCreatedResponse({ description: 'Product created successfully.', type: ProductResponseDto })
  create(@Body() body: CreateProductDto, @UploadedFile() file?: any) {
    const image = file ? `/uploads/${file.filename}` : body.image;
    return this.productsService.create({ ...body, image });
  }

  @Get()
  @ApiOperation({ summary: 'List all products' })
  @ApiOkResponse({ description: 'Products returned successfully.', type: [ProductResponseDto] })
  list() {
    return this.productsService.list();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a product by id' })
  @ApiParam({ name: 'id', example: 1, type: Number })
  @ApiOkResponse({ description: 'Product returned successfully.', type: ProductResponseDto })
  @ApiNotFoundResponse({ description: 'Product not found.' })
  async get(@Param('id') id: string) {
    const product = await this.productsService.findOne(parseInt(id, 10));
    if (!product) throw new NotFoundException();
    return product;
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a product by id' })
  @ApiParam({ name: 'id', example: 1, type: Number })
  @ApiNoContentResponse({ description: 'Product deleted successfully.' })
  @ApiNotFoundResponse({ description: 'Product not found.' })
  @HttpCode(204)
  async remove(@Param('id') id: string) {
    const removed = await this.productsService.remove(parseInt(id, 10));
    if (!removed) throw new NotFoundException();
  }
}
