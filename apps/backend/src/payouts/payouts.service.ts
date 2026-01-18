import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PayoutAccount } from './payout-account.entity';
import { CreatePayoutDto } from './dto';

@Injectable()
export class PayoutsService {
  constructor(
    @InjectRepository(PayoutAccount)
    private payoutsRepository: Repository<PayoutAccount>,
  ) {}

  async create(
    shopId: string,
    createPayoutDto: CreatePayoutDto,
  ): Promise<PayoutAccount> {
    // Check if payout account already exists
    const existing = await this.findByShop(shopId);
    if (existing) {
      // Update existing
      Object.assign(existing, createPayoutDto);
      return this.payoutsRepository.save(existing);
    }

    const payout = this.payoutsRepository.create({
      ...createPayoutDto,
      shopId,
    });
    return this.payoutsRepository.save(payout);
  }

  async findByShop(shopId: string): Promise<PayoutAccount | null> {
    return this.payoutsRepository.findOne({ where: { shopId } });
  }

  async update(
    shopId: string,
    updateDto: Partial<CreatePayoutDto>,
  ): Promise<PayoutAccount> {
    const payout = await this.findByShop(shopId);
    if (!payout) {
      throw new NotFoundException('Payout account not found');
    }
    Object.assign(payout, updateDto);
    return this.payoutsRepository.save(payout);
  }
}
