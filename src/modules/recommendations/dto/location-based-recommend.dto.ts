import { IsNotEmpty, IsOptional, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { LocationDto } from './get-recommendations.dto';

export class LocationBasedRecommendDto {
  @ApiProperty({ description: '用户位置', type: LocationDto })
  @IsNotEmpty()
  location: LocationDto;

  @ApiProperty({ description: '搜索半径(km)', required: false, default: 3 })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  radius?: number;

  @ApiProperty({ description: '限制返回数量', required: false, default: 20 })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  limit?: number;
}
