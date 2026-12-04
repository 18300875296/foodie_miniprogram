import {
  IsNotEmpty,
  IsString,
  IsOptional,
  IsNumber,
  IsArray,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class CreateRestaurantDto {
  @ApiProperty({ description: '餐厅名称' })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({ description: '餐厅地址' })
  @IsNotEmpty()
  @IsString()
  address: string;

  @ApiProperty({ description: '纬度' })
  @IsNotEmpty()
  @IsNumber()
  @Type(() => Number)
  latitude: number;

  @ApiProperty({ description: '经度' })
  @IsNotEmpty()
  @IsNumber()
  @Type(() => Number)
  longitude: number;

  @ApiProperty({ description: '联系电话', required: false })
  @IsOptional()
  @IsString()
  phone?: string;

  @ApiProperty({ description: '菜系', type: [String], required: false })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  cuisines?: string[];

  @ApiProperty({ description: '人均消费(元)', required: false })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  avgPrice?: number;

  @ApiProperty({ description: '营业时间', required: false })
  @IsOptional()
  @IsString()
  businessHours?: string;

  @ApiProperty({ description: '餐厅图片', type: [String], required: false })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  images?: string[];

  @ApiProperty({ description: '餐厅简介', required: false })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ description: '特色菜', type: [String], required: false })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  specialtyDishes?: string[];

  @ApiProperty({ description: '标签', type: [String], required: false })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[];
}
