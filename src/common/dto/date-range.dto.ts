import { ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsDateString,
  IsOptional,
  ValidateIf,
  IsNotEmpty,
} from 'class-validator';

/**
 * 日期范围 DTO
 * 用于接收日期范围查询参数
 *
 * @example
 * ```typescript
 * @Get()
 * findByDateRange(@Query() query: DateRangeDto) {
 *   const { startDate, endDate } = query;
 *   // 使用日期范围查询数据
 * }
 * ```
 */
export class DateRangeDto {
  /**
   * 开始日期（ISO 8601 格式）
   * @example "2024-01-01T00:00:00.000Z"
   */
  @ApiPropertyOptional({
    description: '开始日期（ISO 8601 格式）',
    example: '2024-01-01T00:00:00.000Z',
    type: String,
    format: 'date-time',
  })
  @IsOptional()
  @IsDateString(
    {},
    {
      message:
        '开始日期格式不正确，请使用 ISO 8601 格式（如：2024-01-01T00:00:00.000Z）',
    },
  )
  startDate?: string;

  /**
   * 结束日期（ISO 8601 格式）
   * @example "2024-12-31T23:59:59.999Z"
   */
  @ApiPropertyOptional({
    description: '结束日期（ISO 8601 格式）',
    example: '2024-12-31T23:59:59.999Z',
    type: String,
    format: 'date-time',
  })
  @IsOptional()
  @IsDateString(
    {},
    {
      message:
        '结束日期格式不正确，请使用 ISO 8601 格式（如：2024-12-31T23:59:59.999Z）',
    },
  )
  @ValidateIf((o) => o.startDate !== undefined)
  @IsNotEmpty({ message: '如果提供了开始日期，结束日期不能为空' })
  endDate?: string;

  /**
   * 验证日期范围的逻辑
   * 如果提供了开始日期和结束日期，确保结束日期不早于开始日期
   */
  validateRange(): boolean {
    if (this.startDate && this.endDate) {
      const start = new Date(this.startDate);
      const end = new Date(this.endDate);
      return end >= start;
    }
    return true;
  }

  /**
   * 获取开始日期的 Date 对象
   * @returns 开始日期的 Date 对象，如果未提供则返回 undefined
   */
  getStartDate(): Date | undefined {
    return this.startDate ? new Date(this.startDate) : undefined;
  }

  /**
   * 获取结束日期的 Date 对象
   * @returns 结束日期的 Date 对象，如果未提供则返回 undefined
   */
  getEndDate(): Date | undefined {
    return this.endDate ? new Date(this.endDate) : undefined;
  }
}
