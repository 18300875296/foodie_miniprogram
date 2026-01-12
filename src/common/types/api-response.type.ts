/**
 * API 响应类型定义
 * 统一所有 API 响应的格式
 */

/**
 * 统一成功响应格式接口
 * @template T 响应数据类型
 *
 * @example
 * ```typescript
 * const response: ApiResponse<User> = {
 *   success: true,
 *   code: 200,
 *   message: '获取成功',
 *   data: { id: 1, name: 'John' },
 *   timestamp: '2024-01-01T00:00:00.000Z',
 *   path: '/api/users/1'
 * };
 * ```
 */
export interface ApiResponse<T = unknown> {
  /** 是否成功 */
  success: true;
  /** HTTP 状态码 */
  code: number;
  /** 可选的成功消息 */
  message?: string;
  /** 响应数据 */
  data: T;
  /** 时间戳（ISO 8601 格式） */
  timestamp: string;
  /** 请求路径 */
  path: string;
}

/**
 * 统一错误响应格式接口
 *
 * @example
 * ```typescript
 * const errorResponse: ErrorResponse = {
 *   success: false,
 *   code: 400,
 *   message: '参数错误',
 *   timestamp: '2024-01-01T00:00:00.000Z',
 *   path: '/api/users',
 *   statusCode: 400,
 *   details: { field: 'email', reason: '格式不正确' }
 * };
 * ```
 */
export interface ErrorResponse {
  /** 是否成功 */
  success: false;
  /** 错误代码 */
  code: number;
  /** 错误消息 */
  message: string;
  /** 时间戳（ISO 8601 格式） */
  timestamp: string;
  /** 请求路径 */
  path: string;
  /** HTTP 状态码 */
  statusCode: number;
  /** 错误详情（可选，通常只在开发环境返回） */
  details?: unknown;
  /** 错误堆栈（可选，通常只在开发环境返回） */
  stack?: string;
}

/**
 * HTTP 异常响应类型（兼容 HttpExceptionResponse）
 * @deprecated 使用 ErrorResponse 代替
 */
export type HttpExceptionResponse = ErrorResponse;

/**
 * 异常响应类型（兼容 ExceptionResponse）
 * @deprecated 使用 ErrorResponse 代替
 */
export type ExceptionResponse = ErrorResponse;

/**
 * API 响应联合类型
 * 表示一个 API 响应可能是成功响应或错误响应
 */
export type ApiResponseUnion<T = unknown> = ApiResponse<T> | ErrorResponse;
