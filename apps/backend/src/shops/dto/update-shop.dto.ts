import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsBoolean, IsObject } from 'class-validator';

export class UpdateShopDto {
  @ApiProperty({ example: 'My Updated Store', required: false })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiProperty({ example: 'Updated description', required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ example: 'https://example.com/new-logo.png', required: false })
  @IsString()
  @IsOptional()
  logo?: string;

  @ApiProperty({ example: { primaryColor: '#ff0000' }, required: false })
  @IsObject()
  @IsOptional()
  templateConfig?: Record<string, any>;

  @ApiProperty({ example: 'modern', required: false })
  @IsString()
  @IsOptional()
  template?: string;

  @ApiProperty({ example: true, required: false })
  @IsBoolean()
  @IsOptional()
  isLive?: boolean;
}
