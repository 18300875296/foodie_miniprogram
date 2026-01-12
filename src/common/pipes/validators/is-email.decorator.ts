import {
  registerDecorator,
  ValidationOptions,
  ValidatorConstraint,
  ValidatorConstraintInterface,
  ValidationArguments,
  isEmail,
} from 'class-validator';

/**
 * 邮箱验证约束
 */
@ValidatorConstraint({ async: false })
export class IsEmailConstraint implements ValidatorConstraintInterface {
  validate(value: any, args: ValidationArguments): boolean {
    if (typeof value !== 'string') {
      return false;
    }

    return isEmail(value);
  }

  defaultMessage(args: ValidationArguments): string {
    return `${args.property} 必须是有效的邮箱地址`;
  }
}

/**
 * 邮箱验证装饰器
 *
 * 验证字符串是否为有效的邮箱地址
 *
 * 使用示例：
 * class CreateUserDto {
 *   @IsEmail()
 *   email: string;
 * }
 *
 * 注意：class-validator 已经提供了 @IsEmail() 装饰器，
 * 这个自定义装饰器主要用于统一错误消息格式
 *
 * @param validationOptions 验证选项
 */
export function IsEmailCustom(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      constraints: [],
      validator: IsEmailConstraint,
    });
  };
}
