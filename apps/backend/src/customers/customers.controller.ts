import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { CustomersService } from './customers.service';
import { ShopsService } from '../shops/shops.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';

@ApiTags('Customers')
@Controller()
export class CustomersController {
  constructor(
    private customersService: CustomersService,
    private shopsService: ShopsService,
  ) {}

  @Get('shops/:shopId/customers')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'List customers for a shop' })
  async findByShop(
    @CurrentUser() user: { userId: string },
    @Param('shopId') shopId: string,
  ) {
    await this.shopsService.verifyOwnership(shopId, user.userId);
    return this.customersService.findByShop(shopId);
  }

  @Get('customers/:id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get customer details' })
  findOne(@Param('id') id: string) {
    return this.customersService.findById(id);
  }
}
