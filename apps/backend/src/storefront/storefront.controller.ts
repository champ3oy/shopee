import { Controller, Get, Post, Param, Body } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { ShopsService } from '../shops/shops.service';
import { ProductsService } from '../products/products.service';
import { OrdersService } from '../orders/orders.service';
import { CreateOrderDto } from '../orders/dto';

@ApiTags('Storefront')
@Controller('storefront')
export class StorefrontController {
  constructor(
    private shopsService: ShopsService,
    private productsService: ProductsService,
    private ordersService: OrdersService,
  ) {}

  @Get(':slug')
  @ApiOperation({ summary: 'Get public shop info by slug' })
  async getShop(@Param('slug') slug: string) {
    const shop = await this.shopsService.findBySlug(slug);
    return {
      id: shop.id,
      name: shop.name,
      slug: shop.slug,
      description: shop.description,
      logo: shop.logo,
      templateConfig: shop.templateConfig,
    };
  }

  @Get(':slug/products')
  @ApiOperation({ summary: 'Get public product list for shop' })
  async getProducts(@Param('slug') slug: string) {
    const shop = await this.shopsService.findBySlug(slug);
    return this.productsService.findActiveByShop(shop.id);
  }

  @Get(':slug/products/:productId')
  @ApiOperation({ summary: 'Get product details' })
  async getProduct(
    @Param('slug') slug: string,
    @Param('productId') productId: string,
  ) {
    await this.shopsService.findBySlug(slug); // Verify shop exists and is live
    return this.productsService.findById(productId);
  }

  @Post(':slug/orders')
  @ApiOperation({ summary: 'Create order from storefront' })
  async createOrder(
    @Param('slug') slug: string,
    @Body() createOrderDto: CreateOrderDto,
  ) {
    return this.ordersService.create(slug, createOrderDto);
  }
}
