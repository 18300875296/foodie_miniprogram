import { Request } from 'express';
import { ApiResponse } from '../types';

// 重新导出类型，保持向后兼容
export type { ApiResponse };

/**
 * 响应构建工具类
 * 提供构建统一响应格式的静态方法
 *
 * @example
 * ```typescript
 * // 在控制器中使用
 * @Get()
 * findAll() {
 *   const data = { users: [] };
 *   return ResponseUtil.success(data, '获取成功');
 * }
 * ```
 */
export class ResponseUtil {
  /**
   * 构建成功响应
   * @param data 响应数据
   * @param message 可选的成功消息
   * @param code HTTP 状态码，默认为 200
   * @param request Express 请求对象（可选，用于获取路径）
   * @returns 统一格式的成功响应
   */
  static success<T>(
    data: T,
    message?: string,
    code: number = 200,
    request?: Request,
  ): ApiResponse<T> {
    return {
      success: true,
      code,
      message,
      data,
      timestamp: new Date().toISOString(),
      path: request?.url || request?.path || '/',
    };
  }

  /**
   * 构建分页响应
   * @param data 响应数据（通常是分页数据）
   * @param message 可选的成功消息
   * @param code HTTP 状态码，默认为 200
   * @param request Express 请求对象（可选，用于获取路径）
   * @returns 统一格式的成功响应
   */
  static paginated<T>(
    data: T,
    message?: string,
    code: number = 200,
    request?: Request,
  ): ApiResponse<T> {
    return this.success(data, message, code, request);
  }

  /**
   * 构建空响应（无数据）
   * @param message 可选的成功消息
   * @param code HTTP 状态码，默认为 200
   * @param request Express 请求对象（可选，用于获取路径）
   * @returns 统一格式的成功响应
   */
  static empty(
    message?: string,
    code: number = 200,
    request?: Request,
  ): ApiResponse<Record<string, never>> {
    return this.success({}, message, code, request);
  }

  /**
   * 构建创建成功响应（201）
   * @param data 响应数据
   * @param message 可选的成功消息，默认为 '创建成功'
   * @param request Express 请求对象（可选，用于获取路径）
   * @returns 统一格式的成功响应
   */
  static created<T>(
    data: T,
    message: string = '创建成功',
    request?: Request,
  ): ApiResponse<T> {
    return this.success(data, message, 201, request);
  }

  /**
   * 构建更新成功响应（200）
   * @param data 响应数据
   * @param message 可选的成功消息，默认为 '更新成功'
   * @param request Express 请求对象（可选，用于获取路径）
   * @returns 统一格式的成功响应
   */
  static updated<T>(
    data: T,
    message: string = '更新成功',
    request?: Request,
  ): ApiResponse<T> {
    return this.success(data, message, 200, request);
  }

  /**
   * 构建删除成功响应（200）
   * @param message 可选的成功消息，默认为 '删除成功'
   * @param request Express 请求对象（可选，用于获取路径）
   * @returns 统一格式的成功响应
   */
  static deleted(
    message: string = '删除成功',
    request?: Request,
  ): ApiResponse<Record<string, never>> {
    return this.success({}, message, 200, request);
  }

  /**
   * 构建无内容响应（204）
   * @param request Express 请求对象（可选，用于获取路径）
   * @returns 统一格式的成功响应
   */
  static noContent(request?: Request): ApiResponse<Record<string, never>> {
    return this.success({}, undefined, 204, request);
  }
}
