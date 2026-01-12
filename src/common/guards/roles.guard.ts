import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from '../decorators/roles.decorator';
import { RequestWithUser } from '../types/request.type';
import { BusinessException } from '../filters/business-exception';

/**
 * 角色守卫
 * 基于角色的访问控制（RBAC）
 * 验证用户是否具有访问接口所需的角色
 *
 * 注意：此守卫需要在JwtAuthGuard之后使用
 * 因为它依赖于request.user中的角色信息
 *
 * @example
 * ```typescript
 * @Controller('admin')
 * @UseGuards(JwtAuthGuard, RolesGuard)
 * export class AdminController {
 *   @Roles('admin')
 *   @Get('users')
 *   getUsers() {
 *     // 只有admin角色可以访问
 *   }
 * }
 * ```
 */
@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  /**
   * 检查用户是否具有所需角色
   */
  canActivate(context: ExecutionContext): boolean {
    // 获取接口所需的角色列表
    const requiredRoles = this.reflector.getAllAndOverride<string[]>(
      ROLES_KEY,
      [context.getHandler(), context.getClass()],
    );

    // 如果没有指定角色要求，允许访问
    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }

    // 获取请求对象和用户信息
    const request = context.switchToHttp().getRequest<RequestWithUser>();
    const user = request.user;

    // 如果没有用户信息，说明未认证
    if (!user) {
      throw BusinessException.unauthorized('未登录，请先登录');
    }

    // 获取用户的角色列表
    const userRoles = user.roles || [];

    // 如果用户没有角色，拒绝访问
    if (!userRoles || userRoles.length === 0) {
      throw BusinessException.forbidden('您没有访问权限');
    }

    // 检查用户是否具有任一所需角色（OR关系）
    const hasRole = requiredRoles.some((role) => userRoles.includes(role));

    if (!hasRole) {
      throw BusinessException.forbidden(
        `需要以下角色之一: ${requiredRoles.join(', ')}`,
      );
    }

    return true;
  }
}
