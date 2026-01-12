import {
  registerDecorator,
  ValidationOptions,
  ValidatorConstraint,
  ValidatorConstraintInterface,
  ValidationArguments,
} from 'class-validator';

/**
 * 手机号验证约束
 */
@ValidatorConstraint({ async: false })
export class IsPhoneConstraint implements ValidatorConstraintInterface {
  /**
   * 中国手机号正则表达式
   * 支持：11位数字，以1开头，第二位为3-9
   */
  private readonly phoneRegex = /^1[3-9]\d{9}$/;

  validate(value: any, args: ValidationArguments): boolean {
    if (typeof value !== 'string') {
      return false;
    }

    return this.phoneRegex.test(value);
  }

  defaultMessage(args: ValidationArguments): string {
    return `${args.property} 必须是有效的手机号码`;
  }
}

/**
 * 手机号验证装饰器
 *
 * 验证字符串是否为有效的中国手机号（11位，以1开头）
 *
 * 使用示例：
 * class CreateUserDto {
 *   @IsPhone()
 *   phone: string;
 * }
 *
 * @param validationOptions 验证选项
 */
export function IsPhone(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      constraints: [],
      validator: IsPhoneConstraint,
    });
  };
}
