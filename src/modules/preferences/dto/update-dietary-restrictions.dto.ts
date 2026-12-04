import { IsOptional, IsArray, IsString, IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateDietaryRestrictionsDto {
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
  @IsBoolean()
  isVegetarian?: boolean;

  @ApiProperty({ description: '是否清真', required: false })
  @IsOptional()
  @IsBoolean()
  isHalal?: boolean;

  @ApiProperty({ description: '是否低糖饮食', required: false })
  @IsOptional()
  @IsBoolean()
  isLowSugar?: boolean;

  @ApiProperty({ description: '是否低脂饮食', required: false })
  @IsOptional()
  @IsBoolean()
  isLowFat?: boolean;
}
