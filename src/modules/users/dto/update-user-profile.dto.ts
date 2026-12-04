import { IsOptional, IsString, IsInt, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export enum Gender {
  MALE = 'male',
  FEMALE = 'female',
  OTHER = 'other',
}

export class UpdateUserProfileDto {
  @ApiProperty({ description: '用户昵称', required: false })
  @IsOptional()
  @IsString()
  nickName?: string;

  @ApiProperty({ description: '用户头像URL', required: false })
  @IsOptional()
  @IsString()
  avatarUrl?: string;

  @ApiProperty({ description: '用户性别', enum: Gender, required: false })
  @IsOptional()
  @IsEnum(Gender)
  gender?: Gender;

  @ApiProperty({ description: '年龄', required: false })
  @IsOptional()
  @IsInt()
  age?: number;

  @ApiProperty({ description: '身高(cm)', required: false })
  @IsOptional()
  @IsInt()
  height?: number;

  @ApiProperty({ description: '体重(kg)', required: false })
  @IsOptional()
  @IsInt()
  weight?: number;

  @ApiProperty({ description: '手机号', required: false })
  @IsOptional()
  @IsString()
  phone?: string;
}
