import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { ProductsService } from './products.service';
import { ShopsService } from '../shops/shops.service';
import { CreateProductDto, UpdateProductDto } from './dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';

@ApiTags('Products')
@Controller()
export class ProductsController {
  constructor(
    private productsService: ProductsService,
    private shopsService: ShopsService,
  ) {}

  @Post('shops/:shopId/products')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Add product to shop' })
  async create(
    @CurrentUser() user: { userId: string },
    @Param('shopId') shopId: string,
    @Body() createProductDto: CreateProductDto,
  ) {
    await this.shopsService.verifyOwnership(shopId, user.userId);
    return this.productsService.create(shopId, createProductDto);
  }

  @Get('shops/:shopId/products')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'List all products in shop' })
  async findAll(
    @CurrentUser() user: { userId: string },
    @Param('shopId') shopId: string,
  ) {
    await this.shopsService.verifyOwnership(shopId, user.userId);
    return this.productsService.findAllByShop(shopId);
  }

  @Get('products/:id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get product by ID' })
  findOne(@Param('id') id: string) {
    return this.productsService.findById(id);
  }

  @Patch('products/:id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update product' })
  async update(
    @CurrentUser() user: { userId: string },
    @Param('id') id: string,
    @Body() updateProductDto: UpdateProductDto,
  ) {
    const product = await this.productsService.findById(id);
    await this.shopsService.verifyOwnership(product.shopId, user.userId);
    return this.productsService.update(id, updateProductDto);
  }

  @Delete('products/:id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete product' })
  async delete(
    @CurrentUser() user: { userId: string },
    @Param('id') id: string,
  ) {
    const product = await this.productsService.findById(id);
    await this.shopsService.verifyOwnership(product.shopId, user.userId);
    return this.productsService.delete(id);
  }
}
