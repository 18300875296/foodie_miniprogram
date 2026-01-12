import {
  PipeTransform,
  Injectable,
  ArgumentMetadata,
  BadRequestException,
} from '@nestjs/common';
import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';

/**
 * 验证错误响应接口
 */
export interface ValidationErrorResponse {
  success: false;
  code: number;
  message: string;
  timestamp: string;
  path: string;
  statusCode: number;
  details: {
    field: string;
    value: unknown;
    constraints: Record<string, string>;
  }[];
}

/**
 * 全局验证管道配置
 *
 * 功能：
 * 1. 自动转换数据类型（字符串数字转数字、字符串布尔转布尔等）
 * 2. 自动验证 DTO
 * 3. 自定义验证错误消息格式
 * 4. 白名单模式（只允许 DTO 中定义的字段）
 *
 * 使用方式：
 * 在 main.ts 中注册为全局管道：
 * app.useGlobalPipes(new GlobalValidationPipe());
 */
@Injectable()
export class GlobalValidationPipe implements PipeTransform<any> {
  /**
   * 是否启用白名单模式（只允许 DTO 中定义的字段）
   */
  private readonly whitelist: boolean;

  /**
   * 是否禁止未定义的字段（如果启用，会抛出错误）
   */
  private readonly forbidNonWhitelisted: boolean;

  /**
   * 是否自动转换类型
   */
  private readonly enableTransform: boolean;

  /**
   * 是否启用隐式类型转换
   */
  private readonly enableImplicitConversion: boolean;

  /**
   * 是否跳过缺失值的验证
   */
  private readonly skipMissingProperties: boolean;

  constructor(options?: {
    whitelist?: boolean;
    forbidNonWhitelisted?: boolean;
    transform?: boolean;
    enableImplicitConversion?: boolean;
    skipMissingProperties?: boolean;
  }) {
    this.whitelist = options?.whitelist ?? true;
    this.forbidNonWhitelisted = options?.forbidNonWhitelisted ?? true;
    this.enableTransform = options?.transform ?? true;
    this.enableImplicitConversion = options?.enableImplicitConversion ?? true;
    this.skipMissingProperties = options?.skipMissingProperties ?? false;
  }

  async transform(value: any, { metatype, type }: ArgumentMetadata) {
    // 如果没有提供元类型，或者不是需要验证的类型，直接返回
    if (!metatype || !this.toValidate(metatype)) {
      return value;
    }

    // 如果 value 是基本类型且不需要转换，直接返回
    if (this.isPrimitiveType(metatype) && !this.enableTransform) {
      return value;
    }

    // 转换为 DTO 实例（自动进行类型转换）
    const object = plainToInstance(metatype, value, {
      enableImplicitConversion: this.enableImplicitConversion,
    });

    // 执行验证
    const errors = await validate(object, {
      skipMissingProperties: this.skipMissingProperties,
      whitelist: this.whitelist,
      forbidNonWhitelisted: this.forbidNonWhitelisted,
    });

    // 如果有验证错误，抛出异常
    if (errors.length > 0) {
      throw this.createValidationException(errors, type);
    }

    return object;
  }

  /**
   * 判断是否需要验证
   */
  private toValidate(metatype: Function): boolean {
    const types: Function[] = [String, Boolean, Number, Array, Object];
    return !types.includes(metatype);
  }

  /**
   * 判断是否为基本类型
   */
  private isPrimitiveType(metatype: Function): boolean {
    const types: Function[] = [String, Boolean, Number];
    return types.includes(metatype);
  }

  /**
   * 创建验证异常
   */
  private createValidationException(
    errors: any[],
    type: string,
  ): BadRequestException {
    // 提取验证错误详情（包括嵌套错误）
    const details = this.extractValidationErrors(errors);

    // 生成错误消息
    const messages = details
      .map((detail) => {
        const constraintMessages = Object.values(detail.constraints);
        return constraintMessages.length > 0
          ? `${detail.field}: ${constraintMessages.join(', ')}`
          : `${detail.field}: 验证失败`;
      })
      .join('; ');

    // 创建异常响应对象（与异常过滤器格式一致）
    const exceptionResponse: ValidationErrorResponse = {
      success: false,
      code: 400,
      message: `数据验证失败: ${messages}`,
      timestamp: new Date().toISOString(),
      path:
        type === 'param' ? '参数' : type === 'query' ? '查询参数' : '请求体',
      statusCode: 400,
      details,
    };

    return new BadRequestException(exceptionResponse);
  }

  /**
   * 提取验证错误（包括嵌套错误）
   */
  private extractValidationErrors(
    errors: any[],
    parentPath: string = '',
  ): Array<{
    field: string;
    value: unknown;
    constraints: Record<string, string>;
  }> {
    const details: Array<{
      field: string;
      value: unknown;
      constraints: Record<string, string>;
    }> = [];

    errors.forEach((error) => {
      const fieldPath = parentPath
        ? `${parentPath}.${error.property}`
        : error.property;

      // 如果有直接的约束错误
      if (error.constraints && Object.keys(error.constraints).length > 0) {
        details.push({
          field: fieldPath,
          value: error.value,
          constraints: { ...error.constraints },
        });
      }

      // 处理嵌套对象的验证错误（包括数组中的对象）
      if (error.children && error.children.length > 0) {
        // 判断是否为数组（通过检查第一个子元素的 property 是否为数字）
        const isArray = Array.isArray(error.value);
        error.children.forEach((child: any, index: number) => {
          // 对于数组，路径格式为 fieldPath[index]
          // 对于对象，路径格式为 fieldPath.childProperty
          const childPath = isArray
            ? `${fieldPath}[${index}]`
            : child.property
              ? `${fieldPath}.${child.property}`
              : fieldPath;
          const childErrors = this.extractValidationErrors([child], childPath);
          details.push(...childErrors);
        });
      }
    });

    return details;
  }
}
