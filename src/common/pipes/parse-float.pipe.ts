import {
  PipeTransform,
  Injectable,
  ArgumentMetadata,
  BadRequestException,
} from '@nestjs/common';

/**
 * 解析浮点数管道
 *
 * 将字符串参数转换为浮点数
 *
 * 使用示例：
 * @Get(':price')
 * findByPrice(@Param('price', ParseFloatPipe) price: number) {
 *   return this.service.findByPrice(price);
 * }
 */
@Injectable()
export class ParseFloatPipe implements PipeTransform<string, number> {
  transform(value: string, metadata: ArgumentMetadata): number {
    const val = parseFloat(value);

    if (isNaN(val)) {
      throw new BadRequestException({
        success: false,
        code: 400,
        message: `参数 ${metadata.data || 'value'} 必须是数字`,
        timestamp: new Date().toISOString(),
        path: metadata.data || '参数',
        statusCode: 400,
        details: {
          field: metadata.data || 'value',
          value,
          expected: 'number',
        },
      });
    }

    return val;
  }
}
