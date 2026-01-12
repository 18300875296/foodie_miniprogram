import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsInt, Min } from 'class-validator';
import { Type } from 'class-transformer';

/**
 * ID 参数 DTO（字符串类型）
 * 用于接收路径参数或查询参数中的 ID
 *
 * @example
 * ```typescript
 * @Get(':id')
 * findOne(@Param() params: IdDto) {
 *   return this.service.findOne(params.id);
 * }
 * ```
 */
export class IdDto {
  /**
   * ID（字符串类型）
   * @example "123"
   */
  @ApiProperty({
    description: 'ID（字符串类型）',
    example: '123',
  })
  @IsNotEmpty({ message: 'ID 不能为空' })
  @IsString({ message: 'ID 必须是字符串' })
  id!: string;
}

/**
 * ID 参数 DTO（数字类型）
 * 用于接收路径参数或查询参数中的数字 ID
 *
 * @example
 * ```typescript
 * @Get(':id')
 * findOne(@Param() params: NumericIdDto) {
 *   return this.service.findOne(params.id);
 * }
 * ```
 */
export class NumericIdDto {
  /**
   * ID（数字类型）
   * @example 123
   */
  @ApiProperty({
    description: 'ID（数字类型）',
    example: 123,
    type: Number,
  })
  @IsNotEmpty({ message: 'ID 不能为空' })
  @Type(() => Number)
  @IsInt({ message: 'ID 必须是整数' })
  @Min(1, { message: 'ID 必须大于 0' })
  id!: number;
}
