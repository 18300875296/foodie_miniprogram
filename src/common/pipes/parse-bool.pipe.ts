import {
  PipeTransform,
  Injectable,
  ArgumentMetadata,
  BadRequestException,
} from '@nestjs/common';

/**
 * 解析布尔值管道
 *
 * 将字符串参数转换为布尔值
 * 支持的值：'true', 'false', '1', '0', 'yes', 'no', 'on', 'off'
 *
 * 使用示例：
 * @Get(':active')
 * findByActive(@Query('active', ParseBoolPipe) active: boolean) {
 *   return this.service.findByActive(active);
 * }
 */
@Injectable()
export class ParseBoolPipe implements PipeTransform<string, boolean> {
  private readonly trueValues = ['true', '1', 'yes', 'on'];
  private readonly falseValues = ['false', '0', 'no', 'off'];

  transform(value: string, metadata: ArgumentMetadata): boolean {
    if (value === undefined || value === null) {
      throw new BadRequestException({
        success: false,
        code: 400,
        message: `参数 ${metadata.data || 'value'} 不能为空`,
        timestamp: new Date().toISOString(),
        path: metadata.data || '参数',
        statusCode: 400,
      });
    }

    const lowerValue = value.toLowerCase().trim();

    if (this.trueValues.includes(lowerValue)) {
      return true;
    }

    if (this.falseValues.includes(lowerValue)) {
      return false;
    }

    throw new BadRequestException({
      success: false,
      code: 400,
      message: `参数 ${metadata.data || 'value'} 必须是布尔值（true/false, 1/0, yes/no, on/off）`,
      timestamp: new Date().toISOString(),
      path: metadata.data || '参数',
      statusCode: 400,
      details: {
        field: metadata.data || 'value',
        value,
        expected: 'boolean',
        supportedValues: [...this.trueValues, ...this.falseValues],
      },
    });
  }
}
