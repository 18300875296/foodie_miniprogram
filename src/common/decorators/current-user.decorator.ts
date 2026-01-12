import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { RequestWithUser } from '../types/request.type';

/**
 * 当前用户装饰器
 * 用于在控制器方法中获取当前登录用户信息
 *
 * @param data 可选，指定要获取的用户字段（如 'id', 'email' 等）
 * @param ctx 执行上下文
 *
 * @example
 * ```typescript
 * @Controller('users')
 * export class UserController {
 *   @Get('profile')
 *   getProfile(@CurrentUser() user: RequestWithUser['user']) {
 *     // 获取完整的用户信息
 *     return user;
 *   }
 *
 *   @Get('my-id')
 *   getMyId(@CurrentUser('id') userId: string) {
 *     // 只获取用户ID
 *     return { id: userId };
 *   }
 * }
 * ```
 */
export const CurrentUser = createParamDecorator(
  (data: string | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest<RequestWithUser>();
    const user = request.user;

    // 如果指定了字段，返回该字段的值
    if (data && user) {
      // 兼容 sub 和 id 字段
      if (data === 'id') {
        return user.id ?? user.sub;
      }
      return user[data as keyof typeof user];
    }

    // 否则返回完整的用户对象
    return user;
  },
);
