import {
  PipeTransform,
  Injectable,
  ArgumentMetadata,
  BadRequestException,
} from '@nestjs/common';

/**
 * 解析枚举管道
 *
 * 将字符串参数转换为枚举值
 *
 * 使用示例：
 * enum Status {
 *   ACTIVE = 'active',
 *   INACTIVE = 'inactive',
 * }
 *
 * @Get(':status')
 * findByStatus(@Param('status', new ParseEnumPipe(Status)) status: Status) {
 *   return this.service.findByStatus(status);
 * }
 */
@Injectable()
export class ParseEnumPipe<T = any> implements PipeTransform<string, T> {
  private readonly enumValues: T[];

  constructor(private readonly enumType: any) {
    // 获取枚举的所有值
    this.enumValues = Object.values(this.enumType);
  }

  transform(value: string, metadata: ArgumentMetadata): T {
    if (!this.enumValues.includes(value as T)) {
      throw new BadRequestException({
        success: false,
        code: 400,
        message: `参数 ${metadata.data || 'value'} 必须是以下值之一: ${this.enumValues.join(', ')}`,
        timestamp: new Date().toISOString(),
        path: metadata.data || '参数',
        statusCode: 400,
        details: {
          field: metadata.data || 'value',
          value,
          allowedValues: this.enumValues,
        },
      });
    }

    return value as T;
  }
}
