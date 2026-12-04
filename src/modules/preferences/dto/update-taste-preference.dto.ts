import { IsOptional, IsInt, Min, Max } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class UpdateTastePreferenceDto {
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

  @ApiProperty({ description: '咸度偏好(0-5)', required: false })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(5)
  @Type(() => Number)
  saltiness?: number;

  @ApiProperty({ description: '酸度偏好(0-5)', required: false })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(5)
  @Type(() => Number)
  sourness?: number;
}
