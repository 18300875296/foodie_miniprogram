import { IsNotEmpty, IsArray, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateCuisinePreferenceDto {
  @ApiProperty({ description: '喜欢的菜系', type: [String] })
  @IsNotEmpty()
  @IsArray()
  @IsString({ each: true })
  cuisines: string[];
}
