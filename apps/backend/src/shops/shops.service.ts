import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Shop } from './shop.entity';
import { CreateShopDto, UpdateShopDto } from './dto';

@Injectable()
export class ShopsService {
  constructor(
    @InjectRepository(Shop)
    private shopsRepository: Repository<Shop>,
  ) {}

  async create(userId: string, createShopDto: CreateShopDto): Promise<Shop> {
    const slug = this.generateSlug(createShopDto.name);
    const shop = this.shopsRepository.create({
      ...createShopDto,
      userId,
      slug,
    });
    return this.shopsRepository.save(shop);
  }

  async findAllByUser(userId: string): Promise<Shop[]> {
    return this.shopsRepository.find({ where: { userId } });
  }

  async findById(id: string): Promise<Shop> {
    const shop = await this.shopsRepository.findOne({ where: { id } });
    if (!shop) {
      throw new NotFoundException('Shop not found');
    }
    return shop;
  }

  async findBySlug(slug: string): Promise<Shop> {
    const shop = await this.shopsRepository.findOne({
      where: { slug, isLive: true },
    });
    if (!shop) {
      throw new NotFoundException('Shop not found');
    }
    return shop;
  }

  async update(
    id: string,
    userId: string,
    updateShopDto: UpdateShopDto,
  ): Promise<Shop> {
    const shop = await this.findById(id);
    if (shop.userId !== userId) {
      throw new ForbiddenException('Not authorized to update this shop');
    }
    Object.assign(shop, updateShopDto);
    return this.shopsRepository.save(shop);
  }

  async verifyOwnership(shopId: string, userId: string): Promise<Shop> {
    const shop = await this.findById(shopId);
    if (shop.userId !== userId) {
      throw new ForbiddenException('Not authorized to access this shop');
    }
    return shop;
  }

  private generateSlug(name: string): string {
    const baseSlug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
    const randomSuffix = Math.random().toString(36).substring(2, 8);
    return `${baseSlug}-${randomSuffix}`;
  }
}
