import {
  IsOptional,
  IsArray,
  IsString,
  IsNumber,
  IsInt,
  Min,
  Max,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class CreatePreferenceDto {
  @ApiProperty({ description: '喜欢的菜系', type: [String], required: false })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  cuisines?: string[];

  @ApiProperty({ description: '辣度偏好(0-5)', required: false })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(5)
  @Type(() => Number)
  spiciness?: number;

  @ApiProperty({ description: '甜度偏好(0-5)', required: false })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(5)
  @Type(() => Number)
  sweetness?: number;

  @ApiProperty({ description: '最低价格(元)', required: false })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  minPrice?: number;

  @ApiProperty({ description: '最高价格(元)', required: false })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  maxPrice?: number;

  @ApiProperty({ description: '过敏原', type: [String], required: false })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  allergens?: string[];

  @ApiProperty({ description: '饮食禁忌', type: [String], required: false })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  dietaryRestrictions?: string[];

  @ApiProperty({ description: '不喜欢的食材', type: [String], required: false })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  dislikedIngredients?: string[];

  @ApiProperty({ description: '是否素食', required: false })
  @IsOptional()
  isVegetarian?: boolean;

  @ApiProperty({ description: '是否清真', required: false })
  @IsOptional()
  isHalal?: boolean;
}
