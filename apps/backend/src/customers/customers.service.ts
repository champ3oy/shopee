import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Customer } from './customer.entity';
import { Shop } from '../shops/shop.entity';

@Injectable()
export class CustomersService {
  constructor(
    @InjectRepository(Customer)
    private customersRepository: Repository<Customer>,
  ) {}

  async findOrCreate(
    email: string,
    name: string,
    phone?: string,
    address?: string,
  ): Promise<Customer> {
    let customer = await this.customersRepository.findOne({ where: { email } });
    if (!customer) {
      customer = this.customersRepository.create({
        email,
        name,
        phone,
        address,
      });
      customer = await this.customersRepository.save(customer);
    } else {
      // Update customer info if provided
      if (name) customer.name = name;
      if (phone) customer.phone = phone;
      if (address) customer.address = address;
      customer = await this.customersRepository.save(customer);
    }
    return customer;
  }

  async addToShop(customer: Customer, shop: Shop): Promise<void> {
    const existing = await this.customersRepository
      .createQueryBuilder('customer')
      .leftJoinAndSelect('customer.shops', 'shop')
      .where('customer.id = :customerId', { customerId: customer.id })
      .andWhere('shop.id = :shopId', { shopId: shop.id })
      .getOne();

    if (!existing?.shops?.length) {
      customer.shops = customer.shops || [];
      customer.shops.push(shop);
      await this.customersRepository.save(customer);
    }
  }

  async findByShop(shopId: string): Promise<Customer[]> {
    return this.customersRepository
      .createQueryBuilder('customer')
      .innerJoin('customer.shops', 'shop')
      .where('shop.id = :shopId', { shopId })
      .getMany();
  }

  async findById(id: string): Promise<Customer | null> {
    return this.customersRepository.findOne({
      where: { id },
      relations: ['orders'],
    });
  }
}
