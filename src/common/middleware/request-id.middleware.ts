import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { randomUUID } from 'crypto';

/**
 * 请求ID中间件
 * 为每个请求生成唯一的请求ID，用于请求追踪和日志关联
 *
 * 功能：
 * 1. 为每个请求生成唯一ID（UUID v4）
 * 2. 将请求ID添加到请求头（X-Request-Id）
 * 3. 将请求ID附加到请求对象（request.id）
 * 4. 支持从请求头读取已有请求ID（用于分布式追踪）
 *
 * @example
 * ```typescript
 * // 在 main.ts 中注册
 * app.use(RequestIdMiddleware);
 *
 * // 在控制器中使用
 * @Get()
 * getData(@Req() req: Request) {
 *   console.log(req.id); // 请求ID
 * }
 * ```
 */
@Injectable()
export class RequestIdMiddleware implements NestMiddleware {
  /**
   * 中间件处理函数
   */
  use(req: Request, res: Response, next: NextFunction): void {
    // 尝试从请求头获取已有的请求ID（用于分布式追踪）
    const existingRequestId =
      (req.headers['x-request-id'] as string) ||
      (req.headers['x-correlation-id'] as string);

    // 如果已有请求ID，使用它；否则生成新的
    const requestId = existingRequestId || randomUUID();

    // 将请求ID附加到请求对象
    (req as Request & { id: string }).id = requestId;

    // 将请求ID添加到响应头，方便客户端追踪
    res.setHeader('X-Request-Id', requestId);

    // 继续处理请求
    next();
  }
}
