import { SetMetadata } from '@nestjs/common';

/**
 * 公开接口元数据键
 * 用于标记不需要认证的接口
 */
export const IS_PUBLIC_KEY = 'isPublic';

/**
 * 公开接口装饰器
 * 使用此装饰器标记的接口将跳过JWT认证守卫
 *
 * @example
 * ```typescript
 * @Controller('auth')
 * export class AuthController {
 *   @Public()
 *   @Post('login')
 *   login() {
 *     // 此接口不需要认证
 *   }
 * }
 * ```
 */
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);
