import {
  registerDecorator,
  ValidationOptions,
  ValidatorConstraint,
  ValidatorConstraintInterface,
  ValidationArguments,
} from 'class-validator';

/**
 * 日期字符串验证约束
 */
@ValidatorConstraint({ async: false })
export class IsDateStringConstraint implements ValidatorConstraintInterface {
  validate(value: any, args: ValidationArguments): boolean {
    if (typeof value !== 'string') {
      return false;
    }

    // 检查是否为有效的 ISO 8601 日期字符串
    const date = new Date(value);
    return !isNaN(date.getTime()) && value === date.toISOString();
  }

  defaultMessage(args: ValidationArguments): string {
    return `${args.property} 必须是有效的 ISO 8601 日期字符串（如：2024-01-01T00:00:00.000Z）`;
  }
}

/**
 * 日期字符串验证装饰器
 *
 * 验证字符串是否为有效的 ISO 8601 日期字符串
 *
 * 使用示例：
 * class CreateEventDto {
 *   @IsDateString()
 *   startDate: string;
 * }
 *
 * @param validationOptions 验证选项
 */
export function IsDateString(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      constraints: [],
      validator: IsDateStringConstraint,
    });
  };
}
