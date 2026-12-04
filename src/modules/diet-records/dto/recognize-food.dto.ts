import { IsNotEmpty, IsString, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class RecognizeFoodDto {
  @ApiProperty({ description: '食物图片URL或Base64' })
  @IsNotEmpty()
  @IsString()
  image: string;

  @ApiProperty({ description: '用户ID' })
  @IsNotEmpty()
  @IsString()
  userId: string;

  @ApiProperty({
    description: '是否自动创建记录',
    required: false,
    default: false,
  })
  @IsOptional()
  autoCreate?: boolean;
}
