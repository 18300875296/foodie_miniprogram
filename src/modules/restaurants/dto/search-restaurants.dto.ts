import {
  IsNotEmpty,
  IsString,
  IsOptional,
  IsNumber,
  IsArray,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { PageDto } from '@/common/dto';

export class SearchRestaurantsDto extends PageDto {
  @ApiProperty({ description: '搜索关键词' })
  @IsNotEmpty()
  @IsString()
  keyword: string;

  @ApiProperty({ description: '菜系筛选', type: [String], required: false })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  cuisines?: string[];

  @ApiProperty({ description: '最低价格', required: false })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  minPrice?: number;

  @ApiProperty({ description: '最高价格', required: false })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  maxPrice?: number;

  @ApiProperty({ description: '用户位置-纬度', required: false })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  latitude?: number;

  @ApiProperty({ description: '用户位置-经度', required: false })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  longitude?: number;

  @ApiProperty({ description: '搜索半径(km)', required: false })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  radius?: number;
}
