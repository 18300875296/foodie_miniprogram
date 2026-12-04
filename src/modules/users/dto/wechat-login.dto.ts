import { IsNotEmpty, IsString, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class WechatLoginDto {
  @ApiProperty({ description: '微信登录code' })
  @IsNotEmpty({ message: 'code不能为空' })
  @IsString()
  code: string;

  @ApiProperty({ description: '用户昵称', required: false })
  @IsOptional()
  @IsString()
  nickName?: string;

  @ApiProperty({ description: '用户头像URL', required: false })
  @IsOptional()
  @IsString()
  avatarUrl?: string;

  @ApiProperty({ description: '用户性别', required: false })
  @IsOptional()
  @IsString()
  gender?: string;
}
