import { SetMetadata } from '@nestjs/common';
import { ThrottleOptions } from '../guards/throttle.guard';

/**
 * 限流配置元数据键
 */
export const THROTTLE_OPTIONS_KEY = 'throttle:options';

/**
 * 限流开关元数据键
 */
export const THROTTLE_KEY = 'throttle:enabled';

/**
 * 限流装饰器
 * 用于配置接口的限流规则
 *
 * @param options 限流配置选项
 *
 * @example
 * ```typescript
 * // 基于IP限流：每分钟最多10次请求
 * @Throttle({ ttl: 60, limit: 10, identifier: 'ip' })
 * @Get('data')
 * getData() {
 *   return { data: 'test' };
 * }
 *
 * // 基于用户ID限流：每小时最多100次请求
 * @Throttle({ ttl: 3600, limit: 100, identifier: 'user' })
 * @Post('submit')
 * submitData() {
 *   return { success: true };
 * }
 *
 * // 同时使用IP和用户ID限流
 * @Throttle({ ttl: 60, limit: 5, identifier: 'both' })
 * @Post('sensitive')
 * sensitiveOperation() {
 *   return { success: true };
 * }
 *
 * // 禁用限流（覆盖全局配置）
 * @Throttle(null)
 * @Get('public')
 * publicEndpoint() {
 *   return { data: 'public' };
 * }
 * ```
 */
export const Throttle = (options: ThrottleOptions | null) => {
  return SetMetadata(THROTTLE_OPTIONS_KEY, options);
};

/**
 * 禁用限流装饰器
 * 用于禁用特定接口的限流（即使全局启用了限流）
 *
 * @example
 * ```typescript
 * @SkipThrottle()
 * @Get('health')
 * healthCheck() {
 *   return { status: 'ok' };
 * }
 * ```
 */
export const SkipThrottle = () => {
  return SetMetadata(THROTTLE_KEY, false);
};
