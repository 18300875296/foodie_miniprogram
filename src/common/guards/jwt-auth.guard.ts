import {
  Injectable,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AuthGuard } from '@nestjs/passport';
import { Observable } from 'rxjs';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator';
import { BusinessException } from '../filters/business-exception';

/**
 * JWT 认证守卫
 * 验证请求中的JWT Token，确保请求来自已登录用户
 *
 * 功能：
 * 1. 从请求头提取JWT Token
 * 2. 验证Token有效性
 * 3. 解析用户信息并附加到请求对象
 * 4. 支持@Public()装饰器跳过认证
 *
 * @example
 * ```typescript
 * // 全局注册（在main.ts或app.module.ts中）
 * app.useGlobalGuards(new JwtAuthGuard());
 *
 * // 或在控制器/方法上使用
 * @UseGuards(JwtAuthGuard)
 * @Controller('users')
 * export class UserController {
 *   // 需要认证的接口
 * }
 * ```
 */
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  constructor(private reflector: Reflector) {
    super();
  }

  /**
   * 检查是否可以激活守卫
   * 如果接口标记了@Public()，则跳过认证
   */
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    // 检查是否标记为公开接口
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    // 如果是公开接口，直接允许访问
    if (isPublic) {
      return true;
    }

    // 否则执行JWT认证
    return super.canActivate(context);
  }

  /**
   * 处理认证失败的情况
   */
  handleRequest<TUser = unknown>(
    err: Error | null,
    user: TUser,
    info: Error | string | unknown,
  ): TUser {
    // 如果有错误或用户不存在，抛出未授权异常
    if (err || !user) {
      // 处理不同的错误类型
      if (info instanceof Error) {
        // Token过期
        if (info.name === 'TokenExpiredError') {
          throw BusinessException.unauthorized('Token已过期，请重新登录');
        }
        // Token无效
        if (info.name === 'JsonWebTokenError') {
          throw BusinessException.unauthorized('Token无效，请重新登录');
        }
        // 其他错误
        throw BusinessException.unauthorized(
          info.message || '认证失败，请重新登录',
        );
      }

      // 字符串类型的错误信息
      if (typeof info === 'string') {
        throw BusinessException.unauthorized(info || '认证失败，请重新登录');
      }

      // 默认错误
      throw BusinessException.unauthorized('认证失败，请重新登录');
    }

    return user;
  }
}
