import { HttpException, HttpStatus } from '@nestjs/common';

/**
 * 业务异常类
 * 用于处理业务逻辑中的异常情况
 */
export class BusinessException extends HttpException {
  /**
   * 错误代码（自定义错误代码，便于前端处理）
   */
  readonly code: number;

  /**
   * 错误消息
   */
  readonly message: string;

  /**
   * 错误详情（可选，用于存储额外的错误信息）
   */
  readonly details?: unknown;

  constructor(
    message: string,
    code: number = 1000,
    status: HttpStatus = HttpStatus.BAD_REQUEST,
    details?: unknown,
  ) {
    super(message, status);
    this.code = code;
    this.message = message;
    this.details = details;
  }

  /**
   * 创建业务异常（静态方法，便于使用）
   */
  static create(
    message: string,
    code?: number,
    status?: HttpStatus,
    details?: unknown,
  ): BusinessException {
    return new BusinessException(message, code, status, details);
  }

  /**
   * 创建资源未找到异常
   */
  static notFound(
    message: string = '资源未找到',
    details?: unknown,
  ): BusinessException {
    return new BusinessException(message, 1001, HttpStatus.NOT_FOUND, details);
  }

  /**
   * 创建未授权异常
   */
  static unauthorized(
    message: string = '未授权',
    details?: unknown,
  ): BusinessException {
    return new BusinessException(
      message,
      1002,
      HttpStatus.UNAUTHORIZED,
      details,
    );
  }

  /**
   * 创建禁止访问异常
   */
  static forbidden(
    message: string = '禁止访问',
    details?: unknown,
  ): BusinessException {
    return new BusinessException(message, 1003, HttpStatus.FORBIDDEN, details);
  }

  /**
   * 创建参数错误异常
   */
  static badRequest(
    message: string = '参数错误',
    details?: unknown,
  ): BusinessException {
    return new BusinessException(
      message,
      1004,
      HttpStatus.BAD_REQUEST,
      details,
    );
  }

  /**
   * 创建冲突异常（如资源已存在）
   */
  static conflict(
    message: string = '资源冲突',
    details?: unknown,
  ): BusinessException {
    return new BusinessException(message, 1005, HttpStatus.CONFLICT, details);
  }

  /**
   * 创建内部服务器错误异常
   */
  static internal(
    message: string = '内部服务器错误',
    details?: unknown,
  ): BusinessException {
    return new BusinessException(
      message,
      1006,
      HttpStatus.INTERNAL_SERVER_ERROR,
      details,
    );
  }

  /**
   * 创建请求过于频繁异常
   */
  static tooManyRequests(
    message: string = '请求过于频繁',
    details?: unknown,
  ): BusinessException {
    return new BusinessException(
      message,
      1007,
      HttpStatus.TOO_MANY_REQUESTS,
      details,
    );
  }
}
