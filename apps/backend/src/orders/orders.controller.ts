import {
  Controller,
  Get,
  Post,
  Patch,
  Body,
  Param,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { OrdersService } from './orders.service';
import { ShopsService } from '../shops/shops.service';
import { UpdateOrderStatusDto } from './dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';

@ApiTags('Orders')
@Controller()
export class OrdersController {
  constructor(
    private ordersService: OrdersService,
    private shopsService: ShopsService,
  ) {}

  @Get('shops/:shopId/orders')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'List orders for a shop' })
  async findAll(
    @CurrentUser() user: { userId: string },
    @Param('shopId') shopId: string,
  ) {
    await this.shopsService.verifyOwnership(shopId, user.userId);
    return this.ordersService.findAllByShop(shopId);
  }

  @Get('orders/:id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get order details' })
  async findOne(
    @CurrentUser() user: { userId: string },
    @Param('id') id: string,
  ) {
    const order = await this.ordersService.findById(id);
    await this.shopsService.verifyOwnership(order.shopId, user.userId);
    return order;
  }

  @Patch('orders/:id/status')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update order status' })
  async updateStatus(
    @CurrentUser() user: { userId: string },
    @Param('id') id: string,
    @Body() updateStatusDto: UpdateOrderStatusDto,
  ) {
    const order = await this.ordersService.findById(id);
    await this.shopsService.verifyOwnership(order.shopId, user.userId);
    return this.ordersService.updateStatus(id, updateStatusDto.status);
  }
}
