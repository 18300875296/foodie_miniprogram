import { SetMetadata } from '@nestjs/common';

/**
 * 角色元数据键
 * 用于存储接口所需的角色信息
 */
export const ROLES_KEY = 'roles';

/**
 * 角色装饰器
 * 用于标记接口所需的用户角色
 *
 * @param roles 允许访问的角色列表（OR关系，满足任一角色即可）
 *
 * @example
 * ```typescript
 * @Controller('admin')
 * export class AdminController {
 *   @Roles('admin')
 *   @Get('users')
 *   getUsers() {
 *     // 只有admin角色可以访问
 *   }
 *
 *   @Roles('admin', 'moderator')
 *   @Get('posts')
 *   getPosts() {
 *     // admin或moderator角色可以访问
 *   }
 * }
 * ```
 */
export const Roles = (...roles: string[]) => SetMetadata(ROLES_KEY, roles);
