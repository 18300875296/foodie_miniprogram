import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { ConfigService } from '@nestjs/config';
import { CustomLoggerService } from '../logger/custom-logger.service';
import { BusinessException } from './business-exception';
import { HttpExceptionFilter } from './http-exception.filter';
import { ErrorResponse } from '../types';

// 使用 ErrorResponse 类型
type ExceptionResponse = ErrorResponse;

/**
 * 全局异常过滤器
 * 捕获所有未处理的异常，返回统一的错误响应格式
 */
@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger: CustomLoggerService;
  private readonly httpExceptionFilter: HttpExceptionFilter;
  private readonly isDevelopment: boolean;

  constructor(logger: CustomLoggerService, configService: ConfigService) {
    this.logger = logger;
    this.httpExceptionFilter = new HttpExceptionFilter(logger);
    this.isDevelopment =
      configService.get<string>('NODE_ENV', 'development') === 'development';
  }

  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    // 如果是 HttpException（包括 BusinessException），使用专门的过滤器处理
    if (exception instanceof HttpException) {
      return this.httpExceptionFilter.catch(exception, host);
    }

    // 处理业务异常
    if (exception instanceof BusinessException) {
      return this.httpExceptionFilter.catch(exception, host);
    }

    // 处理 Prisma 错误
    if (this.isPrismaError(exception)) {
      return this.handlePrismaError(exception, request, response);
    }

    // 处理其他未知异常
    return this.handleUnknownError(exception, request, response);
  }

  /**
   * 判断是否为 Prisma 错误
   */
  private isPrismaError(exception: unknown): boolean {
    return (
      exception !== null &&
      typeof exception === 'object' &&
      'code' in exception &&
      'meta' in exception &&
      'clientVersion' in exception
    );
  }

  /**
   * 处理 Prisma 错误
   */
  private handlePrismaError(
    exception: unknown,
    request: Request,
    response: Response,
  ): void {
    const prismaError = exception as {
      code: string;
      meta?: Record<string, unknown>;
      message?: string;
    };

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let code = 2000;
    let message = '数据库操作失败';

    // 根据 Prisma 错误代码处理
    switch (prismaError.code) {
      case 'P2002':
        // 唯一约束违反
        status = HttpStatus.CONFLICT;
        code = 2001;
        message = '数据已存在';
        break;
      case 'P2025':
        // 记录未找到
        status = HttpStatus.NOT_FOUND;
        code = 2002;
        message = '记录不存在';
        break;
      case 'P2003':
        // 外键约束失败
        status = HttpStatus.BAD_REQUEST;
        code = 2003;
        message = '关联数据不存在';
        break;
      case 'P2014':
        // 必需关系违反
        status = HttpStatus.BAD_REQUEST;
        code = 2004;
        message = '必需的关系数据缺失';
        break;
      default:
        message = prismaError.message || message;
    }

    const errorResponse: ExceptionResponse = {
      success: false,
      code,
      message,
      timestamp: new Date().toISOString(),
      path: request.url,
      statusCode: status,
      ...(this.isDevelopment &&
        prismaError.meta && { details: prismaError.meta }),
      ...(this.isDevelopment && { stack: this.getErrorStack(exception) }),
    };

    // 记录错误日志
    this.logger.error(
      {
        type: 'PrismaError',
        code: prismaError.code,
        message: prismaError.message,
        meta: prismaError.meta,
        request: {
          method: request.method,
          url: request.url,
          body: request.body as unknown,
          query: request.query as unknown,
          params: request.params as unknown,
          ip: request.ip,
        },
      },
      this.getErrorStack(exception),
      'AllExceptionsFilter',
    );

    response.status(status).json(errorResponse);
  }

  /**
   * 处理未知错误
   */
  private handleUnknownError(
    exception: unknown,
    request: Request,
    response: Response,
  ): void {
    const status = HttpStatus.INTERNAL_SERVER_ERROR;
    const message =
      exception instanceof Error
        ? exception.message
        : '服务器内部错误，请稍后重试';

    const errorResponse: ExceptionResponse = {
      success: false,
      code: 5000,
      message: this.isDevelopment ? message : '服务器内部错误，请稍后重试',
      timestamp: new Date().toISOString(),
      path: request.url,
      statusCode: status,
      ...(this.isDevelopment && { stack: this.getErrorStack(exception) }),
    };

    // 记录详细错误日志
    this.logger.error(
      {
        type: 'UnknownError',
        message: message,
        exception:
          exception instanceof Error
            ? {
                name: exception.name,
                message: exception.message,
              }
            : String(exception),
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
      this.getErrorStack(exception),
      'AllExceptionsFilter',
    );

    response.status(status).json(errorResponse);
  }

  /**
   * 获取错误堆栈信息
   */
  private getErrorStack(exception: unknown): string | undefined {
    if (exception instanceof Error) {
      return exception.stack;
    }
    return undefined;
  }
}
