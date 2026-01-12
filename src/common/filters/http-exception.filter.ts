import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { CustomLoggerService } from '../logger/custom-logger.service';
import { ErrorResponse } from '../types';

// 使用 ErrorResponse 类型
type HttpExceptionResponse = ErrorResponse;

/**
 * HTTP 异常过滤器
 * 专门处理 NestJS 的 HttpException 及其子类
 */
@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger: CustomLoggerService;

  constructor(logger: CustomLoggerService) {
    this.logger = logger;
  }

  catch(exception: HttpException, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();
    const status = exception.getStatus();
    const exceptionResponse = exception.getResponse();

    // 提取错误消息
    let message: string;
    let details: unknown;

    if (typeof exceptionResponse === 'string') {
      message = exceptionResponse;
    } else if (
      typeof exceptionResponse === 'object' &&
      exceptionResponse !== null
    ) {
      const responseObj = exceptionResponse as Record<string, unknown>;
      message =
        (responseObj.message as string) ||
        (Array.isArray(responseObj.message)
          ? (responseObj.message as string[]).join(', ')
          : String(exception.message)) ||
        '请求失败';
      details = responseObj.details || responseObj.error;
    } else {
      message = exception.message || '请求失败';
    }

    // 从业务异常中提取错误代码
    let code = status;
    if (
      'code' in exception &&
      typeof (exception as { code: number }).code === 'number'
    ) {
      code = (exception as { code: number }).code;
    }

    // 构建错误响应
    const errorResponse: HttpExceptionResponse = {
      success: false,
      code,
      message,
      timestamp: new Date().toISOString(),
      path: request.url,
      statusCode: status,
    };

    // 如果有详情，添加到响应中
    if (details !== undefined && details !== null) {
      errorResponse.details = details;
    }

    // 记录日志（根据状态码决定日志级别）
    const logLevel = status >= 500 ? 'error' : 'warn';
    this.logger[logLevel](
      `HTTP ${status} ${request.method} ${request.url} - ${message}`,
      'HttpExceptionFilter',
    );

    // 如果状态码 >= 500，记录详细错误信息
    if (status >= 500) {
      this.logger.error(
        {
          exception: exception.name,
          message: exception.message,
          stack: exception.stack,
          request: {
            method: request.method,
            url: request.url,
            body: request.body as unknown,
            query: request.query as unknown,
            params: request.params as unknown,
            ip: request.ip,
            userAgent: request.get('user-agent'),
          },
        },
        exception.stack,
        'HttpExceptionFilter',
      );
    }

    // 返回错误响应
    response.status(status).json(errorResponse);
  }
}
