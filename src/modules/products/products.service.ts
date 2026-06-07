import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from '../../entities/product.entity';
import { CreateProductDto, ProductResponseDto } from './dto/product.dto';

@Injectable()
export class ProductsService {
  constructor(@InjectRepository(Product) private repo: Repository<Product>) {}

  async create(data: CreateProductDto): Promise<ProductResponseDto> {
    const product = this.repo.create({
      name: data.name,
      description: data.description,
      category: data.category,
      price: Number(data.price),
      image: data.image,
    });
    return this.toFrontendProduct(await this.repo.save(product));
  }

  async list(): Promise<ProductResponseDto[]> {
    const products = await this.repo.find({ order: { id: 'ASC' } });
    return products.map((product) => this.toFrontendProduct(product));
  }

  async findOne(id: number): Promise<ProductResponseDto | null> {
    const product = await this.repo.findOne({ where: { id } });
    return product ? this.toFrontendProduct(product) : null;
  }

  async remove(id: number): Promise<boolean> {
    const result = await this.repo.delete(id);
    return Boolean(result.affected);
  }

  private toFrontendProduct(product: Product): ProductResponseDto {
    return {
      id: product.id,
      _id: String(product.id),
      name: product.name,
      description: product.description,
      price: Number(product.price),
      category: product.category,
      image: product.image,
    };
  }
}
