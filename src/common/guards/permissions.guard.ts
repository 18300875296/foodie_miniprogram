import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { PERMISSIONS_KEY } from '../decorators/permissions.decorator';
import { RequestWithUser } from '../types/request.type';
import { BusinessException } from '../filters/business-exception';

/**
 * 权限守卫
 * 基于权限的访问控制
 * 验证用户是否具有访问接口所需的权限
 *
 * 注意：
 * 1. 此守卫需要在JwtAuthGuard之后使用
 * 2. 权限信息需要存储在用户对象中（可以通过JWT Payload或数据库查询获取）
 * 3. 权限格式建议使用 resource:action 格式（如 read:article, write:article）
 *
 * @example
 * ```typescript
 * @Controller('articles')
 * @UseGuards(JwtAuthGuard, PermissionsGuard)
 * export class ArticleController {
 *   @Permissions('read:article')
 *   @Get(':id')
 *   getArticle() {
 *     // 需要 read:article 权限
 *   }
 *
 *   @Permissions('write:article')
 *   @Post()
 *   createArticle() {
 *     // 需要 write:article 权限
 *   }
 * }
 * ```
 */
@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  /**
   * 检查用户是否具有所需权限
   */
  canActivate(context: ExecutionContext): boolean {
    // 获取接口所需的权限列表
    const requiredPermissions = this.reflector.getAllAndOverride<string[]>(
      PERMISSIONS_KEY,
      [context.getHandler(), context.getClass()],
    );

    // 如果没有指定权限要求，允许访问
    if (!requiredPermissions || requiredPermissions.length === 0) {
      return true;
    }

    // 获取请求对象和用户信息
    const request = context.switchToHttp().getRequest<RequestWithUser>();
    const user = request.user;

    // 如果没有用户信息，说明未认证
    if (!user) {
      throw BusinessException.unauthorized('未登录，请先登录');
    }

    // 获取用户的权限列表
    // 注意：权限信息需要从JWT Payload或数据库中获取
    // 这里假设权限信息存储在 user.permissions 中
    // 如果权限信息存储在数据库中，需要在这里查询
    const userPermissions =
      (user as unknown as { permissions?: string[] }).permissions || [];

    // 如果用户没有权限，拒绝访问
    if (!userPermissions || userPermissions.length === 0) {
      throw BusinessException.forbidden('您没有访问权限');
    }

    // 检查用户是否具有任一所需权限（OR关系）
    const hasPermission = requiredPermissions.some((permission) =>
      userPermissions.includes(permission),
    );

    if (!hasPermission) {
      throw BusinessException.forbidden(
        `需要以下权限之一: ${requiredPermissions.join(', ')}`,
      );
    }

    return true;
  }
}
