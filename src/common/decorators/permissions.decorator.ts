import { SetMetadata } from '@nestjs/common';

/**
 * 权限元数据键
 * 用于存储接口所需的权限信息
 */
export const PERMISSIONS_KEY = 'permissions';

/**
 * 权限装饰器
 * 用于标记接口所需的用户权限
 *
 * @param permissions 允许访问的权限列表（OR关系，满足任一权限即可）
 *
 * @example
 * ```typescript
 * @Controller('articles')
 * export class ArticleController {
 *   @Permissions('read:article')
 *   @Get(':id')
 *   getArticle() {
 *     // 需要 read:article 权限
 *   }
 *
 *   @Permissions('write:article', 'admin:article')
 *   @Post()
 *   createArticle() {
 *     // 需要 write:article 或 admin:article 权限
 *   }
 * }
 * ```
 */
export const Permissions = (...permissions: string[]) =>
  SetMetadata(PERMISSIONS_KEY, permissions);
