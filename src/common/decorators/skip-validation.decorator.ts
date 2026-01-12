import { SetMetadata } from '@nestjs/common';

/**
 * 跳过验证元数据键
 * 用于标记不需要验证的接口或参数
 */
export const SKIP_VALIDATION_KEY = 'skipValidation';

/**
 * 跳过验证装饰器
 * 使用此装饰器标记的接口或参数将跳过全局验证管道
 *
 * 注意：此装饰器主要用于特殊场景，如：
 * - 需要手动处理验证的场景
 * - 需要自定义验证逻辑的场景
 * - 临时跳过验证的场景（不推荐）
 *
 * @example
 * ```typescript
 * @Controller('users')
 * export class UserController {
 *   @SkipValidation()
 *   @Post('special')
 *   specialEndpoint(@Body() data: any) {
 *     // 此接口跳过全局验证
 *   }
 * }
 * ```
 */
export const SkipValidation = () => SetMetadata(SKIP_VALIDATION_KEY, true);
