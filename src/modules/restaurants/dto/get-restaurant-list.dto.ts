import {
  IsOptional,
  IsString,
  IsNumber,
  IsEnum,
  IsArray,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { PageDto } from '@/common/dto';

export enum SortBy {
  RATING = 'rating',
  DISTANCE = 'distance',
  PRICE = 'price',
  POPULARITY = 'popularity',
}

export class GetRestaurantListDto extends PageDto {
  @ApiProperty({ description: '城市', required: false })
  @IsOptional()
  @IsString()
  city?: string;

  @ApiProperty({ description: '区域', required: false })
  @IsOptional()
  @IsString()
  district?: string;

  @ApiProperty({ description: '菜系筛选', type: [String], required: false })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  cuisines?: string[];

  @ApiProperty({ description: '排序方式', enum: SortBy, required: false })
  @IsOptional()
  @IsEnum(SortBy)
  sortBy?: SortBy;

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
}
