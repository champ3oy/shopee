import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './product.entity';
import { CreateProductDto, UpdateProductDto } from './dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private productsRepository: Repository<Product>,
  ) {}

  async create(
    shopId: string,
    createProductDto: CreateProductDto,
  ): Promise<Product> {
    const product = this.productsRepository.create({
      ...createProductDto,
      shopId,
    });
    return this.productsRepository.save(product);
  }

  async findAllByShop(shopId: string): Promise<Product[]> {
    return this.productsRepository.find({
      where: { shopId },
      order: { createdAt: 'DESC' },
    });
  }

  async findActiveByShop(shopId: string): Promise<Product[]> {
    return this.productsRepository.find({
      where: { shopId, isActive: true },
      order: { createdAt: 'DESC' },
    });
  }

  async findById(id: string): Promise<Product> {
    const product = await this.productsRepository.findOne({ where: { id } });
    if (!product) {
      throw new NotFoundException('Product not found');
    }
    return product;
  }

  async update(
    id: string,
    updateProductDto: UpdateProductDto,
  ): Promise<Product> {
    const product = await this.findById(id);
    Object.assign(product, updateProductDto);
    return this.productsRepository.save(product);
  }

  async delete(id: string): Promise<void> {
    const product = await this.findById(id);
    await this.productsRepository.remove(product);
  }

  async countByShop(shopId: string): Promise<number> {
    return this.productsRepository.count({ where: { shopId } });
  }
}
