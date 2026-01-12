import { PageResponseDto } from '../dto';
import { PaginationMeta } from '../types';

// 重新导出类型，保持向后兼容
export type { PaginationMeta };

/**
 * 分页工具类
 * 提供分页相关的辅助函数
 *
 * @example
 * ```typescript
 * // 计算分页元数据
 * const meta = PaginationUtil.calculateMeta(1, 10, 100);
 * // { page: 1, pageSize: 10, total: 100, totalPages: 10, hasPrevious: false, hasNext: true }
 * ```
 */
export class PaginationUtil {
  /**
   * 计算分页元数据
   * @param page 当前页码（从 1 开始）
   * @param pageSize 每页数量
   * @param total 总记录数
   * @returns 分页元数据
   */
  static calculateMeta(
    page: number,
    pageSize: number,
    total: number,
  ): PaginationMeta {
    const totalPages = Math.ceil(total / pageSize);
    return {
      page,
      pageSize,
      total,
      totalPages,
      hasPrevious: page > 1,
      hasNext: page < totalPages,
    };
  }

  /**
   * 计算跳过的记录数（用于数据库查询）
   * @param page 当前页码（从 1 开始）
   * @param pageSize 每页数量
   * @returns 跳过的记录数
   */
  static calculateSkip(page: number, pageSize: number): number {
    return (page - 1) * pageSize;
  }

  /**
   * 验证分页参数
   * @param page 页码
   * @param pageSize 每页数量
   * @param maxPageSize 最大每页数量，默认为 100
   * @returns 验证后的分页参数
   */
  static validateParams(
    page?: number,
    pageSize?: number,
    maxPageSize: number = 100,
  ): { page: number; pageSize: number } {
    const validatedPage = Math.max(1, page ?? 1);
    const validatedPageSize = Math.min(
      Math.max(1, pageSize ?? 10),
      maxPageSize,
    );
    return {
      page: validatedPage,
      pageSize: validatedPageSize,
    };
  }

  /**
   * 创建分页响应（扩展版本，包含更多元数据）
   * @param items 数据列表
   * @param total 总记录数
   * @param page 当前页码
   * @param pageSize 每页数量
   * @returns 分页响应对象
   */
  static createResponse<T>(
    items: T[],
    total: number,
    page: number,
    pageSize: number,
  ): PageResponseDto<T> {
    return PageResponseDto.create(items, total, page, pageSize);
  }

  /**
   * 获取分页范围（用于显示 "第 X-Y 条，共 Z 条"）
   * @param page 当前页码
   * @param pageSize 每页数量
   * @param total 总记录数
   * @returns 分页范围信息
   */
  static getRange(
    page: number,
    pageSize: number,
    total: number,
  ): { start: number; end: number; total: number } {
    const start = total === 0 ? 0 : (page - 1) * pageSize + 1;
    const end = Math.min(page * pageSize, total);
    return { start, end, total };
  }

  /**
   * 生成分页链接（用于 API 响应中的链接）
   * @param baseUrl 基础 URL
   * @param page 当前页码
   * @param pageSize 每页数量
   * @param totalPages 总页数
   * @returns 分页链接对象
   */
  static generateLinks(
    baseUrl: string,
    page: number,
    pageSize: number,
    totalPages: number,
  ): {
    first?: string;
    prev?: string;
    next?: string;
    last?: string;
  } {
    const links: {
      first?: string;
      prev?: string;
      next?: string;
      last?: string;
    } = {};

    if (totalPages > 0) {
      links.first = `${baseUrl}?page=1&pageSize=${pageSize}`;
      links.last = `${baseUrl}?page=${totalPages}&pageSize=${pageSize}`;
    }

    if (page > 1) {
      links.prev = `${baseUrl}?page=${page - 1}&pageSize=${pageSize}`;
    }

    if (page < totalPages) {
      links.next = `${baseUrl}?page=${page + 1}&pageSize=${pageSize}`;
    }

    return links;
  }
}
