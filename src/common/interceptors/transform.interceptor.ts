import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Request, Response } from 'express';
import { ApiResponse } from '../types';

// 重新导出类型，保持向后兼容
export type { ApiResponse };

/**
 * 统一响应格式拦截器
 * 将所有成功的响应转换为统一的格式
 *
 * 功能：
 * 1. 拦截所有成功的响应
 * 2. 转换为统一的响应格式
 * 3. 保留原始数据的结构
 * 4. 添加时间戳、请求路径等信息
 * 5. 处理特殊情况（文件下载、已包装的响应等）
 */
@Injectable()
export class TransformInterceptor<T> implements NestInterceptor<
  T,
  ApiResponse<T> | T
> {
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<ApiResponse<T> | T> {
    const ctx = context.switchToHttp();
    const request = ctx.getRequest<Request>();
    const response = ctx.getResponse<Response>();

    // 检查是否是文件下载响应（Content-Type 包含 application/octet-stream 或其他文件类型）
    const contentType = response.getHeader('content-type');
    const isFileDownload =
      typeof contentType === 'string' &&
      (contentType.includes('application/octet-stream') ||
        contentType.includes('application/pdf') ||
        contentType.includes('image/') ||
        contentType.includes('video/') ||
        contentType.includes('audio/') ||
        contentType.includes('application/vnd.ms-excel') ||
        contentType.includes('application/vnd.openxmlformats'));

    // 如果是文件下载，直接返回，不进行包装
    if (isFileDownload) {
      return next.handle() as Observable<T>;
    }

    return next.handle().pipe(
      map((data) => {
        // 如果响应已经被包装过（已有 success 字段），直接返回
        if (
          data &&
          typeof data === 'object' &&
          'success' in data &&
          (data as { success: unknown }).success === true
        ) {
          return data as ApiResponse<T>;
        }

        // 如果响应是 null 或 undefined，转换为空对象
        const responseData = (data ?? {}) as T;

        // 构建统一响应格式
        const apiResponse: ApiResponse<T> = {
          success: true,
          code: response.statusCode || 200,
          data: responseData,
          timestamp: new Date().toISOString(),
          path: request.url,
        };

        // 如果数据中有 message 字段，提取出来（用于某些特殊场景）
        if (
          responseData &&
          typeof responseData === 'object' &&
          'message' in responseData &&
          typeof (responseData as { message: unknown }).message === 'string'
        ) {
          const dataObj = responseData as {
            message: string;
            [key: string]: unknown;
          };
          apiResponse.message = dataObj.message;
          // 移除 data 中的 message，避免重复
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          const { message: _message, ...rest } = dataObj;
          apiResponse.data = rest as T;
        }

        return apiResponse;
      }),
    );
  }
}
