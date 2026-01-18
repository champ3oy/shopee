import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AnalyticsService } from './analytics.service';
import { ShopsService } from '../shops/shops.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';

@ApiTags('Analytics')
@Controller()
export class AnalyticsController {
  constructor(
    private analyticsService: AnalyticsService,
    private shopsService: ShopsService,
  ) {}

  @Get('shops/:shopId/analytics')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get shop analytics dashboard data' })
  async getAnalytics(
    @CurrentUser() user: { userId: string },
    @Param('shopId') shopId: string,
  ) {
    await this.shopsService.verifyOwnership(shopId, user.userId);
    return this.analyticsService.getShopAnalytics(shopId);
  }
}
