import { Injectable } from '@nestjs/common';
import { OrdersService } from '../orders/orders.service';
import { ProductsService } from '../products/products.service';

@Injectable()
export class AnalyticsService {
  constructor(
    private ordersService: OrdersService,
    private productsService: ProductsService,
  ) {}

  async getShopAnalytics(shopId: string) {
    const [totalRevenue, orderCount, productCount, recentOrders, monthlySales] =
      await Promise.all([
        this.ordersService.getTotalRevenueByShop(shopId),
        this.ordersService.countByShop(shopId),
        this.productsService.countByShop(shopId),
        this.ordersService.getRecentByShop(shopId, 5),
        this.ordersService.getMonthlySales(shopId, 6),
      ]);

    return {
      totalRevenue,
      orderCount,
      productCount,
      monthlySales,
      recentOrders: recentOrders.map((order) => ({
        id: order.id,
        total: order.total,
        status: order.status,
        customerName: order.customer?.name,
        createdAt: order.createdAt,
      })),
    };
  }
}
