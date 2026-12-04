import { IsOptional, IsString, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { PageDto } from '@/common/dto';
import { MealType } from './create-diet-record.dto';

export class GetDietRecordsDto extends PageDto {
  @ApiProperty({ description: '用户ID' })
  @IsOptional()
  @IsString()
  userId?: string;

  @ApiProperty({ description: '开始日期', required: false })
  @IsOptional()
  @IsString()
  startDate?: string;

  @ApiProperty({ description: '结束日期', required: false })
  @IsOptional()
  @IsString()
  endDate?: string;

  @ApiProperty({ description: '用餐类型', enum: MealType, required: false })
  @IsOptional()
  @IsEnum(MealType)
  mealType?: MealType;

  @ApiProperty({ description: '餐厅ID', required: false })
  @IsOptional()
  @IsString()
  restaurantId?: string;
}
