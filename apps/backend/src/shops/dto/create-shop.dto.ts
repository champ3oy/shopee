import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, MinLength } from 'class-validator';

export class CreateShopDto {
  @ApiProperty({ example: 'My Awesome Store' })
  @IsString()
  @MinLength(2)
  name: string;

  @ApiProperty({ example: 'A store selling awesome products', required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ example: 'https://example.com/logo.png', required: false })
  @IsString()
  @IsOptional()
  logo?: string;

  @ApiProperty({ example: 'modern', required: false })
  @IsString()
  @IsOptional()
  template?: string;
}
