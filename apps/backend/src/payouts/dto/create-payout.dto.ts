import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class CreatePayoutDto {
  @ApiProperty({ example: 'Chase Bank' })
  @IsString()
  bankName: string;

  @ApiProperty({ example: '1234567890' })
  @IsString()
  accountNumber: string;

  @ApiProperty({ example: 'John Doe' })
  @IsString()
  accountHolder: string;
}
