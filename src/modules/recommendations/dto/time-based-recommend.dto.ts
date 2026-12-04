import { IsOptional, IsEnum, IsString, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { MealTime } from './get-recommendations.dto';

export class TimeBasedRecommendDto {
  @ApiProperty({ description: '用餐时间', enum: MealTime, required: false })
  @IsOptional()
  @IsEnum(MealTime)
  mealTime?: MealTime;

  @ApiProperty({ description: '具体时间(ISO格式)', required: false })
  @IsOptional()
  @IsString()
  dateTime?: string;

  @ApiProperty({ description: '限制返回数量', required: false, default: 20 })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  limit?: number;
}
