import { Module } from '@nestjs/common';
import { StorefrontController } from './storefront.controller';
import { ShopsModule } from '../shops/shops.module';
import { ProductsModule } from '../products/products.module';
import { OrdersModule } from '../orders/orders.module';

@Module({
  imports: [ShopsModule, ProductsModule, OrdersModule],
  controllers: [StorefrontController],
})
export class StorefrontModule {}
