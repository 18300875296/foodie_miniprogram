import {
  PipeTransform,
  Injectable,
  ArgumentMetadata,
  BadRequestException,
} from '@nestjs/common';

/**
 * 解析整数管道
 *
 * 将字符串参数转换为整数
 *
 * 使用示例：
 * @Get(':id')
 * findOne(@Param('id', ParseIntPipe) id: number) {
 *   return this.service.findOne(id);
 * }
 */
@Injectable()
export class ParseIntPipe implements PipeTransform<string, number> {
  transform(value: string, metadata: ArgumentMetadata): number {
    const val = parseInt(value, 10);

    if (isNaN(val)) {
      throw new BadRequestException({
        success: false,
        code: 400,
        message: `参数 ${metadata.data || 'value'} 必须是整数`,
        timestamp: new Date().toISOString(),
        path: metadata.data || '参数',
        statusCode: 400,
        details: {
          field: metadata.data || 'value',
          value,
          expected: 'integer',
        },
      });
    }

    return val;
  }
}
