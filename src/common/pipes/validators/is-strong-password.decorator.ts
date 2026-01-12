import {
  registerDecorator,
  ValidationOptions,
  ValidatorConstraint,
  ValidatorConstraintInterface,
  ValidationArguments,
} from 'class-validator';

/**
 * 强密码验证选项
 */
export interface StrongPasswordOptions {
  /** 最小长度 */
  minLength?: number;
  /** 是否要求包含大写字母 */
  requireUppercase?: boolean;
  /** 是否要求包含小写字母 */
  requireLowercase?: boolean;
  /** 是否要求包含数字 */
  requireNumbers?: boolean;
  /** 是否要求包含特殊字符 */
  requireSpecialChars?: boolean;
}

/**
 * 强密码验证约束
 */
@ValidatorConstraint({ async: false })
export class IsStrongPasswordConstraint implements ValidatorConstraintInterface {
  private readonly options: Required<StrongPasswordOptions>;

  constructor(options?: StrongPasswordOptions) {
    this.options = {
      minLength: options?.minLength ?? 8,
      requireUppercase: options?.requireUppercase ?? true,
      requireLowercase: options?.requireLowercase ?? true,
      requireNumbers: options?.requireNumbers ?? true,
      requireSpecialChars: options?.requireSpecialChars ?? true,
    };
  }

  validate(value: any, args: ValidationArguments): boolean {
    if (typeof value !== 'string') {
      return false;
    }

    // 检查最小长度
    if (value.length < this.options.minLength) {
      return false;
    }

    // 检查是否包含大写字母
    if (this.options.requireUppercase && !/[A-Z]/.test(value)) {
      return false;
    }

    // 检查是否包含小写字母
    if (this.options.requireLowercase && !/[a-z]/.test(value)) {
      return false;
    }

    // 检查是否包含数字
    if (this.options.requireNumbers && !/\d/.test(value)) {
      return false;
    }

    // 检查是否包含特殊字符
    if (
      this.options.requireSpecialChars &&
      !/[!@#$%^&*(),.?":{}|<>]/.test(value)
    ) {
      return false;
    }

    return true;
  }

  defaultMessage(args: ValidationArguments): string {
    const requirements: string[] = [];

    if (this.options.minLength) {
      requirements.push(`至少 ${this.options.minLength} 个字符`);
    }
    if (this.options.requireUppercase) {
      requirements.push('包含大写字母');
    }
    if (this.options.requireLowercase) {
      requirements.push('包含小写字母');
    }
    if (this.options.requireNumbers) {
      requirements.push('包含数字');
    }
    if (this.options.requireSpecialChars) {
      requirements.push('包含特殊字符');
    }

    return `${args.property} 必须是强密码（${requirements.join('、')}）`;
  }
}

/**
 * 强密码验证装饰器
 *
 * 验证字符串是否为强密码
 *
 * 使用示例：
 * class CreateUserDto {
 *   @IsStrongPassword()
 *   password: string;
 * }
 *
 * 或者使用自定义选项：
 * class CreateUserDto {
 *   @IsStrongPassword({ minLength: 12, requireSpecialChars: false })
 *   password: string;
 * }
 *
 * @param options 验证选项
 * @param validationOptions 验证选项
 */
export function IsStrongPassword(
  options?: StrongPasswordOptions,
  validationOptions?: ValidationOptions,
) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      constraints: [options],
      validator: new IsStrongPasswordConstraint(options),
    });
  };
}
