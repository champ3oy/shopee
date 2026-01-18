import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order, OrderStatus } from './order.entity';
import { OrderItem } from './order-item.entity';
import { CreateOrderDto } from './dto';
import { ProductsService } from '../products/products.service';
import { CustomersService } from '../customers/customers.service';
import { ShopsService } from '../shops/shops.service';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private ordersRepository: Repository<Order>,
    @InjectRepository(OrderItem)
    private orderItemsRepository: Repository<OrderItem>,
    private productsService: ProductsService,
    private customersService: CustomersService,
    private shopsService: ShopsService,
  ) {}

  async create(
    shopSlug: string,
    createOrderDto: CreateOrderDto,
  ): Promise<Order> {
    const shop = await this.shopsService.findBySlug(shopSlug);

    // Find or create customer
    const customer = await this.customersService.findOrCreate(
      createOrderDto.customerEmail,
      createOrderDto.customerName,
      createOrderDto.customerPhone,
      createOrderDto.shippingAddress,
    );

    // Associate customer with shop
    await this.customersService.addToShop(customer, shop);

    // Calculate total and create order items
    let total = 0;
    const items: OrderItem[] = [];

    for (const itemDto of createOrderDto.items) {
      const product = await this.productsService.findById(itemDto.productId);
      if (product.shopId !== shop.id) {
        throw new BadRequestException('Product does not belong to this shop');
      }
      if (!product.isActive) {
        throw new BadRequestException(
          `Product ${product.title} is not available`,
        );
      }
      if (product.inventory < itemDto.quantity) {
        throw new BadRequestException(
          `Insufficient inventory for ${product.title}`,
        );
      }

      const itemTotal = Number(product.price) * itemDto.quantity;
      total += itemTotal;

      const orderItem = this.orderItemsRepository.create({
        productId: product.id,
        quantity: itemDto.quantity,
        price: product.price,
      });
      items.push(orderItem);

      // Update inventory
      await this.productsService.update(product.id, {
        inventory: product.inventory - itemDto.quantity,
      });
    }

    const order = this.ordersRepository.create({
      shopId: shop.id,
      customerId: customer.id,
      shippingAddress: createOrderDto.shippingAddress,
      total,
      items,
    });

    return this.ordersRepository.save(order);
  }

  async findAllByShop(shopId: string): Promise<Order[]> {
    return this.ordersRepository.find({
      where: { shopId },
      relations: ['customer', 'items', 'items.product'],
      order: { createdAt: 'DESC' },
    });
  }

  async findById(id: string): Promise<Order> {
    const order = await this.ordersRepository.findOne({
      where: { id },
      relations: ['customer', 'items', 'items.product', 'shop'],
    });
    if (!order) {
      throw new NotFoundException('Order not found');
    }
    return order;
  }

  async updateStatus(id: string, status: OrderStatus): Promise<Order> {
    const order = await this.findById(id);
    order.status = status;
    return this.ordersRepository.save(order);
  }

  async countByShop(shopId: string): Promise<number> {
    return this.ordersRepository.count({ where: { shopId } });
  }

  async getTotalRevenueByShop(shopId: string): Promise<number> {
    const result = await this.ordersRepository
      .createQueryBuilder('order')
      .select('SUM(order.total)', 'total')
      .where('order.shopId = :shopId', { shopId })
      .andWhere('order.status != :status', { status: OrderStatus.CANCELLED })
      .getRawOne();
    return Number(result?.total || 0);
  }

  async getRecentByShop(shopId: string, limit: number = 5): Promise<Order[]> {
    return this.ordersRepository.find({
      where: { shopId },
      relations: ['customer'],
      order: { createdAt: 'DESC' },
      take: limit,
    });
  }

  async getMonthlySales(
    shopId: string,
    months: number = 6,
  ): Promise<{ name: string; total: number }[]> {
    const startDate = new Date();
    startDate.setMonth(startDate.getMonth() - months + 1);
    startDate.setDate(1);
    startDate.setHours(0, 0, 0, 0);

    const result = await this.ordersRepository
      .createQueryBuilder('order')
      .select("TO_CHAR(order.createdAt, 'YYYY-MM')", 'month')
      .addSelect('SUM(order.total)', 'total')
      .where('order.shopId = :shopId', { shopId })
      .andWhere('order.status != :status', { status: OrderStatus.CANCELLED })
      .andWhere('order.createdAt >= :startDate', {
        startDate: startDate.toISOString(),
      })
      .groupBy('month')
      .orderBy('month', 'ASC')
      .getRawMany();

    // Create a map of all months in the range
    const monthNames = [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ];
    const monthlySales: { name: string; total: number }[] = [];

    for (let i = 0; i < months; i++) {
      const date = new Date();
      date.setMonth(date.getMonth() - months + 1 + i);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      const monthData = result.find((r) => r.month === monthKey);
      monthlySales.push({
        name: monthNames[date.getMonth()],
        total: Number(monthData?.total || 0),
      });
    }

    return monthlySales;
  }
}
