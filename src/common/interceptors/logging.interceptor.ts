import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Request, Response } from 'express';
import { CustomLoggerService } from '../logger/custom-logger.service';

/**
 * 日志拦截器配置接口
 */
export interface LoggingInterceptorOptions {
  /**
   * 慢请求阈值（毫秒），超过此时间的请求会被记录为慢请求
   * @default 1000
   */
  slowRequestThreshold?: number;

  /**
   * 需要排除的路径（不记录日志）
   * @default ['/health', '/metrics']
   */
  excludePaths?: string[];

  /**
   * 是否记录请求体
   * @default false
   */
  logRequestBody?: boolean;

  /**
   * 是否记录响应体
   * @default false
   */
  logResponseBody?: boolean;
}

/**
 * 日志拦截器
 * 记录请求和响应日志
 *
 * 功能：
 * 1. 记录请求信息（方法、路径、参数、IP等）
 * 2. 记录响应信息（状态码、响应时间）
 * 3. 记录慢请求（超过阈值的请求）
 * 4. 支持排除特定路径（如健康检查）
 */
@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly options: Required<LoggingInterceptorOptions>;

  constructor(
    private readonly logger: CustomLoggerService,
    options?: LoggingInterceptorOptions,
  ) {
    this.options = {
      slowRequestThreshold: options?.slowRequestThreshold ?? 1000,
      excludePaths: options?.excludePaths ?? ['/health', '/metrics'],
      logRequestBody: options?.logRequestBody ?? false,
      logResponseBody: options?.logResponseBody ?? false,
    };
  }

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const ctx = context.switchToHttp();
    const request = ctx.getRequest<Request>();
    const response = ctx.getResponse<Response>();

    // 检查是否需要排除此路径
    if (this.shouldExcludePath(request.url)) {
      return next.handle();
    }

    const { method, url, ip, query, params } = request;
    const userAgent = request.get('user-agent') || '';
    const startTime = Date.now();

    // 记录请求信息
    const requestInfo: Record<string, unknown> = {
      method,
      url,
      ip,
      userAgent,
    };

    // 如果有查询参数，添加到日志中
    if (Object.keys(query).length > 0) {
      requestInfo.query = query;
    }

    // 如果有路径参数，添加到日志中
    if (Object.keys(params).length > 0) {
      requestInfo.params = params;
    }

    // 如果配置了记录请求体，添加到日志中
    if (this.options.logRequestBody && request.body) {
      requestInfo.body = this.sanitizeBody(request.body);
    }

    this.logger.debug(
      `Incoming Request: ${method} ${url}`,
      'LoggingInterceptor',
    );
    this.logger.verbose(requestInfo, 'LoggingInterceptor');

    return next.handle().pipe(
      tap({
        next: (data) => {
          const endTime = Date.now();
          const duration = endTime - startTime;
          const statusCode = response.statusCode;

          // 构建响应日志信息
          const responseInfo: Record<string, unknown> = {
            method,
            url,
            statusCode,
            duration: `${duration}ms`,
            ip,
          };

          // 如果配置了记录响应体，添加到日志中
          if (this.options.logResponseBody && data) {
            responseInfo.response = this.sanitizeResponse(data);
          }

          // 根据响应时间和状态码决定日志级别
          if (duration > this.options.slowRequestThreshold) {
            // 慢请求记录为警告
            this.logger.warn(
              `Slow Request: ${method} ${url} - ${duration}ms`,
              'LoggingInterceptor',
            );
            this.logger.warn(responseInfo, 'LoggingInterceptor');
          } else if (statusCode >= 400) {
            // 错误响应记录为警告
            this.logger.warn(
              `Request Error: ${method} ${url} - ${statusCode} - ${duration}ms`,
              'LoggingInterceptor',
            );
            this.logger.warn(responseInfo, 'LoggingInterceptor');
          } else {
            // 正常响应记录为调试信息
            this.logger.debug(
              `Outgoing Response: ${method} ${url} - ${statusCode} - ${duration}ms`,
              'LoggingInterceptor',
            );
            this.logger.verbose(responseInfo, 'LoggingInterceptor');
          }
        },
        error: (error: unknown) => {
          const endTime = Date.now();
          const duration = endTime - startTime;

          // 错误请求记录为错误日志
          const errorMessage =
            error instanceof Error ? error.message : String(error);
          const errorStack = error instanceof Error ? error.stack : undefined;

          this.logger.error(
            `Request Failed: ${method} ${url} - ${duration}ms`,
            errorStack,
            'LoggingInterceptor',
          );
          this.logger.error(
            JSON.stringify({
              method,
              url,
              duration: `${duration}ms`,
              ip,
              error: errorMessage,
            }),
            errorStack,
            'LoggingInterceptor',
          );
        },
      }),
    );
  }

  /**
   * 检查路径是否应该被排除
   */
  private shouldExcludePath(path: string): boolean {
    return this.options.excludePaths.some((excludePath) =>
      path.startsWith(excludePath),
    );
  }

  /**
   * 清理请求体中的敏感信息
   */
  private sanitizeBody(body: unknown): unknown {
    if (!body || typeof body !== 'object') {
      return body;
    }

    const sensitiveFields = ['password', 'token', 'secret', 'authorization'];
    const sanitized = { ...(body as Record<string, unknown>) };

    for (const field of sensitiveFields) {
      if (field in sanitized) {
        sanitized[field] = '***REDACTED***';
      }
    }

    return sanitized;
  }

  /**
   * 清理响应体中的敏感信息
   */
  private sanitizeResponse(data: unknown): unknown {
    if (!data || typeof data !== 'object') {
      return data;
    }

    const sensitiveFields = ['password', 'token', 'secret', 'authorization'];
    const sanitized = { ...(data as Record<string, unknown>) };

    for (const field of sensitiveFields) {
      if (field in sanitized) {
        sanitized[field] = '***REDACTED***';
      }
    }

    return sanitized;
  }
}
