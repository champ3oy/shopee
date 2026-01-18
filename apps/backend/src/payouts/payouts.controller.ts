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
import { PayoutsService } from './payouts.service';
import { ShopsService } from '../shops/shops.service';
import { CreatePayoutDto } from './dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';

@ApiTags('Payouts')
@Controller()
export class PayoutsController {
  constructor(
    private payoutsService: PayoutsService,
    private shopsService: ShopsService,
  ) {}

  @Post('shops/:shopId/payout')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create or update payout account' })
  async create(
    @CurrentUser() user: { userId: string },
    @Param('shopId') shopId: string,
    @Body() createPayoutDto: CreatePayoutDto,
  ) {
    await this.shopsService.verifyOwnership(shopId, user.userId);
    return this.payoutsService.create(shopId, createPayoutDto);
  }

  @Get('shops/:shopId/payout')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get payout account for shop' })
  async findByShop(
    @CurrentUser() user: { userId: string },
    @Param('shopId') shopId: string,
  ) {
    await this.shopsService.verifyOwnership(shopId, user.userId);
    return this.payoutsService.findByShop(shopId);
  }

  @Patch('shops/:shopId/payout')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update payout account' })
  async update(
    @CurrentUser() user: { userId: string },
    @Param('shopId') shopId: string,
    @Body() updatePayoutDto: Partial<CreatePayoutDto>,
  ) {
    await this.shopsService.verifyOwnership(shopId, user.userId);
    return this.payoutsService.update(shopId, updatePayoutDto);
  }
}
