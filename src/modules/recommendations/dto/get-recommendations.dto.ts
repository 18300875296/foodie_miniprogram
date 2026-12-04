import {
  IsNotEmpty,
  IsString,
  IsOptional,
  IsNumber,
  IsEnum,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export enum MealTime {
  BREAKFAST = 'breakfast',
  LUNCH = 'lunch',
  DINNER = 'dinner',
  SNACK = 'snack',
}

export class LocationDto {
  @ApiProperty({ description: '纬度' })
  @IsNotEmpty()
  @IsNumber()
  @Type(() => Number)
  lat: number;

  @ApiProperty({ description: '经度' })
  @IsNotEmpty()
  @IsNumber()
  @Type(() => Number)
  lng: number;
}

export class GetRecommendationsDto {
  @ApiProperty({ description: '用户ID' })
  @IsNotEmpty()
  @IsString()
  userId: string;

  @ApiProperty({ description: '用户位置', type: LocationDto })
  @IsNotEmpty()
  location: LocationDto;

  @ApiProperty({ description: '搜索半径(km)', required: false, default: 3 })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  radius?: number;

  @ApiProperty({ description: '用餐时间', enum: MealTime, required: false })
  @IsOptional()
  @IsEnum(MealTime)
  mealTime?: MealTime;

  @ApiProperty({ description: '限制返回数量', required: false, default: 20 })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  limit?: number;
}
