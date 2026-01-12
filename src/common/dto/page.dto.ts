import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsOptional, Min, Max, IsPositive } from 'class-validator';

/**
 * 分页请求 DTO
 * 用于接收分页查询参数
 *
 * @example
 * ```typescript
 * @Get()
 * findAll(@Query() query: PageDto) {
 *   const { page, pageSize } = query;
 *   // 使用分页参数查询数据
 * }
 * ```
 */
export class PageDto {
  /**
   * 页码（从 1 开始）
   * @default 1
   * @example 1
   */
  @ApiPropertyOptional({
    description: '页码（从 1 开始）',
    example: 1,
    default: 1,
    minimum: 1,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: '页码必须是整数' })
  @Min(1, { message: '页码必须大于 0' })
  page?: number = 1;

  /**
   * 每页数量
   * @default 10
   * @example 10
   */
  @ApiPropertyOptional({
    description: '每页数量',
    example: 10,
    default: 10,
    minimum: 1,
    maximum: 100,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: '每页数量必须是整数' })
  @Min(1, { message: '每页数量必须大于 0' })
  @Max(100, { message: '每页数量不能超过 100' })
  pageSize?: number = 10;

  /**
   * 获取跳过的记录数（用于数据库查询）
   * @returns 跳过的记录数
   */
  get skip(): number {
    return ((this.page ?? 1) - 1) * (this.pageSize ?? 10);
  }

  /**
   * 获取每页数量（用于数据库查询）
   * @returns 每页数量
   */
  get take(): number {
    return this.pageSize ?? 10;
  }
}

/**
 * 分页响应 DTO
 * 用于返回分页查询结果
 *
 * @template T 数据项类型
 */
export class PageResponseDto<T> {
  /**
   * 数据列表
   */
  @ApiProperty({ description: '数据列表', isArray: true })
  items!: T[];

  /**
   * 分页元数据
   */
  @ApiProperty({
    description: '分页元数据',
    example: {
      page: 1,
      pageSize: 10,
      total: 100,
      totalPages: 10,
    },
  })
  meta!: {
    /** 当前页码 */
    page: number;
    /** 每页数量 */
    pageSize: number;
    /** 总记录数 */
    total: number;
    /** 总页数 */
    totalPages: number;
  };

  /**
   * 创建分页响应
   * @param items 数据列表
   * @param total 总记录数
   * @param page 当前页码
   * @param pageSize 每页数量
   * @returns 分页响应对象
   */
  static create<T>(
    items: T[],
    total: number,
    page: number,
    pageSize: number,
  ): PageResponseDto<T> {
    const totalPages = Math.ceil(total / pageSize);
    return {
      items,
      meta: {
        page,
        pageSize,
        total,
        totalPages,
      },
    };
  }
}
