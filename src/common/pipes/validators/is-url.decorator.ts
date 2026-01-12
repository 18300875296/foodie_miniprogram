import {
  registerDecorator,
  ValidationOptions,
  ValidatorConstraint,
  ValidatorConstraintInterface,
  ValidationArguments,
  isURL,
} from 'class-validator';

/**
 * URL 验证约束
 */
@ValidatorConstraint({ async: false })
export class IsUrlConstraint implements ValidatorConstraintInterface {
  validate(value: any, args: ValidationArguments): boolean {
    if (typeof value !== 'string') {
      return false;
    }

    try {
      return isURL(value, {
        require_protocol: true,
        require_valid_protocol: true,
        protocols: ['http', 'https'],
      });
    } catch {
      return false;
    }
  }

  defaultMessage(args: ValidationArguments): string {
    return `${args.property} 必须是有效的 URL 地址（必须以 http:// 或 https:// 开头）`;
  }
}

/**
 * URL 验证装饰器
 *
 * 验证字符串是否为有效的 URL 地址
 *
 * 使用示例：
 * class CreateLinkDto {
 *   @IsUrl()
 *   url: string;
 * }
 *
 * @param validationOptions 验证选项
 */
export function IsUrl(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      constraints: [],
      validator: IsUrlConstraint,
    });
  };
}
