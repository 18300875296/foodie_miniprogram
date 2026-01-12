import {
  Injectable,
  CanActivate,
  ExecutionContext,
  Optional,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { Request } from 'express';
import { RequestWithUser } from '../types/request.type';
import { BusinessException } from '../filters/business-exception';
import {
  THROTTLE_KEY,
  THROTTLE_OPTIONS_KEY,
} from '../decorators/throttle.decorator';

/**
 * 限流记录接口
 */
interface ThrottleRecord {
  /** 请求次数 */
  count: number;
  /** 重置时间戳 */
  resetTime: number;
}

/**
 * 限流选项
 */
export interface ThrottleOptions {
  /** 时间窗口（秒） */
  ttl: number;
  /** 最大请求次数 */
  limit: number;
  /** 限流标识方式：'ip' | 'user' | 'both' */
  identifier: 'ip' | 'user' | 'both';
  /** 错误消息 */
  message?: string;
}

/**
 * 限流守卫
 * 防止请求过于频繁，支持基于IP和用户ID的限流
 *
 * 功能：
 * 1. 支持基于IP地址限流（适用于未登录用户）
 * 2. 支持基于用户ID限流（适用于已登录用户）
 * 3. 支持同时使用IP和用户ID限流
 * 4. 使用内存存储限流记录（生产环境建议使用Redis）
 * 5. 支持自定义限流规则（通过装饰器）
 * 6. 支持通过环境变量配置默认限流参数
 *
 * 环境变量配置：
 * - THROTTLE_TTL: 默认时间窗口（秒），默认60
 * - THROTTLE_LIMIT: 默认最大请求次数，默认10
 * - THROTTLE_IDENTIFIER: 默认限流标识方式（ip|user|both），默认ip
 *
 * @example
 * ```typescript
 * // 全局注册
 * app.useGlobalGuards(new ThrottleGuard(reflector, configService));
 *
 * // 在控制器或方法上使用
 * @Controller('api')
 * @Throttle({ ttl: 60, limit: 10, identifier: 'ip' })
 * export class ApiController {
 *   // 每分钟最多10次请求（基于IP）
 * }
 * ```
 */
@Injectable()
export class ThrottleGuard implements CanActivate {
  /** 限流记录存储（内存存储，生产环境建议使用Redis） */
  private readonly storage = new Map<string, ThrottleRecord>();

  /** 默认限流配置 */
  private readonly defaultOptions: ThrottleOptions;

  constructor(
    private reflector: Reflector,
    @Optional() private configService?: ConfigService,
  ) {
    // 从环境变量或配置服务读取默认配置
    this.defaultOptions = this.getDefaultOptions();

    // 定期清理过期的限流记录（避免内存泄漏）
    setInterval(() => this.cleanup(), 60000); // 每分钟清理一次
  }

  /**
   * 获取默认限流配置
   */
  private getDefaultOptions(): ThrottleOptions {
    // 优先从ConfigService读取（支持配置模块）
    if (this.configService) {
      const ttl = this.configService.get<number>('THROTTLE_TTL', 60);
      const limit = this.configService.get<number>('THROTTLE_LIMIT', 10);
      const identifier = this.configService.get<'ip' | 'user' | 'both'>(
        'THROTTLE_IDENTIFIER',
        'ip',
      );

      return { ttl, limit, identifier };
    }

    // 从环境变量读取（兼容直接使用环境变量）
    const ttl = parseInt(process.env.THROTTLE_TTL || '60', 10);
    const limit = parseInt(process.env.THROTTLE_LIMIT || '10', 10);
    const identifier = (process.env.THROTTLE_IDENTIFIER || 'ip') as
      | 'ip'
      | 'user'
      | 'both';

    return { ttl, limit, identifier };
  }

  /**
   * 检查是否可以激活守卫
   */
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<RequestWithUser>();

    // 获取限流配置（从装饰器或使用默认配置）
    const throttleOptions = this.getThrottleOptions(context);

    // 如果禁用了限流，直接通过
    if (!throttleOptions) {
      return true;
    }

    // 获取限流标识符
    const identifiers = this.getIdentifiers(
      request,
      throttleOptions.identifier,
    );

    // 检查所有标识符是否超过限流
    for (const identifier of identifiers) {
      const key = this.getStorageKey(
        identifier,
        request.method,
        request.path,
        throttleOptions,
      );

      if (this.isThrottled(key, throttleOptions)) {
        const record = this.storage.get(key)!;
        const retryAfter = Math.ceil((record.resetTime - Date.now()) / 1000);

        throw BusinessException.tooManyRequests(
          throttleOptions.message ||
            `请求过于频繁，请在 ${retryAfter} 秒后重试`,
          {
            retryAfter,
            limit: throttleOptions.limit,
            ttl: throttleOptions.ttl,
          },
        );
      }
    }

    return true;
  }

  /**
   * 获取限流配置
   */
  private getThrottleOptions(
    context: ExecutionContext,
  ): ThrottleOptions | null {
    // 先检查方法级别的配置
    const methodOptions = this.reflector.getAllAndOverride<ThrottleOptions>(
      THROTTLE_OPTIONS_KEY,
      [context.getHandler()],
    );

    if (methodOptions !== undefined) {
      return methodOptions === null ? null : methodOptions;
    }

    // 再检查类级别的配置
    const classOptions = this.reflector.getAllAndOverride<ThrottleOptions>(
      THROTTLE_OPTIONS_KEY,
      [context.getClass()],
    );

    if (classOptions !== undefined) {
      return classOptions === null ? null : classOptions;
    }

    // 检查是否禁用了限流
    const isThrottleDisabled = this.reflector.getAllAndOverride<boolean>(
      THROTTLE_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (isThrottleDisabled === false) {
      return null;
    }

    // 使用默认配置
    return this.defaultOptions;
  }

  /**
   * 获取限流标识符列表
   */
  private getIdentifiers(
    request: RequestWithUser,
    identifier: 'ip' | 'user' | 'both',
  ): string[] {
    const identifiers: string[] = [];

    if (identifier === 'ip' || identifier === 'both') {
      const ip = this.getClientIp(request);
      if (ip) {
        identifiers.push(`ip:${ip}`);
      }
    }

    if (identifier === 'user' || identifier === 'both') {
      const userId = request.user?.id || request.user?.sub;
      if (userId) {
        identifiers.push(`user:${userId}`);
      } else if (identifier === 'user') {
        // 如果要求基于用户但用户未登录，使用IP作为后备
        const ip = this.getClientIp(request);
        if (ip) {
          identifiers.push(`ip:${ip}`);
        }
      }
    }

    return identifiers;
  }

  /**
   * 获取客户端IP地址
   */
  private getClientIp(request: Request): string {
    // 优先使用 X-Forwarded-For（代理服务器）
    const forwardedFor = request.headers['x-forwarded-for'] as string;
    if (forwardedFor) {
      return forwardedFor.split(',')[0].trim();
    }

    // 其次使用 X-Real-IP
    const realIp = request.headers['x-real-ip'] as string;
    if (realIp) {
      return realIp;
    }

    // 最后使用 socket.remoteAddress
    return request.socket.remoteAddress || 'unknown';
  }

  /**
   * 获取存储键
   */
  private getStorageKey(
    identifier: string,
    method: string,
    path: string,
    options: ThrottleOptions,
  ): string {
    return `throttle:${identifier}:${method}:${path}:${options.ttl}:${options.limit}`;
  }

  /**
   * 检查是否超过限流
   */
  private isThrottled(key: string, options: ThrottleOptions): boolean {
    const now = Date.now();
    const record = this.storage.get(key);

    // 如果没有记录或记录已过期，创建新记录
    if (!record || record.resetTime <= now) {
      this.storage.set(key, {
        count: 1,
        resetTime: now + options.ttl * 1000,
      });
      return false;
    }

    // 如果未超过限制，增加计数
    if (record.count < options.limit) {
      record.count++;
      return false;
    }

    // 超过限制
    return true;
  }

  /**
   * 清理过期的限流记录
   */
  private cleanup(): void {
    const now = Date.now();
    for (const [key, record] of this.storage.entries()) {
      if (record.resetTime <= now) {
        this.storage.delete(key);
      }
    }
  }
}
