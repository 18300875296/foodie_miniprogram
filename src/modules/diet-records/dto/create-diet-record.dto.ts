import {
  IsNotEmpty,
  IsString,
  IsOptional,
  IsNumber,
  IsEnum,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export enum MealType {
  BREAKFAST = 'breakfast',
  LUNCH = 'lunch',
  DINNER = 'dinner',
  SNACK = 'snack',
}

export class CreateDietRecordDto {
  @ApiProperty({ description: '用户ID' })
  @IsNotEmpty()
  @IsString()
  userId: string;

  @ApiProperty({ description: '食物名称' })
  @IsNotEmpty()
  @IsString()
  foodName: string;

  @ApiProperty({ description: '用餐类型', enum: MealType })
  @IsNotEmpty()
  @IsEnum(MealType)
  mealType: MealType;

  @ApiProperty({ description: '份量(克)', required: false })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  portion?: number;

  @ApiProperty({ description: '热量(kcal)', required: false })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  calories?: number;

  @ApiProperty({ description: '蛋白质(g)', required: false })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  protein?: number;

  @ApiProperty({ description: '脂肪(g)', required: false })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  fat?: number;

  @ApiProperty({ description: '碳水化合物(g)', required: false })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  carbs?: number;

  @ApiProperty({ description: '食物图片URL', required: false })
  @IsOptional()
  @IsString()
  imageUrl?: string;

  @ApiProperty({ description: '餐厅ID', required: false })
  @IsOptional()
  @IsString()
  restaurantId?: string;

  @ApiProperty({ description: '用餐时间', required: false })
  @IsOptional()
  @IsString()
  mealTime?: string;

  @ApiProperty({ description: '备注', required: false })
  @IsOptional()
  @IsString()
  notes?: string;
}
