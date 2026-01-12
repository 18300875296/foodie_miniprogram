/**
 * 分页类型定义
 * 定义分页相关的所有类型
 */

/**
 * 分页元数据接口
 * 包含分页查询的所有元信息
 *
 * @example
 * ```typescript
 * const meta: PaginationMeta = {
 *   page: 1,
 *   pageSize: 10,
 *   total: 100,
 *   totalPages: 10,
 *   hasPrevious: false,
 *   hasNext: true
 * };
 * ```
 */
export interface PaginationMeta {
  /** 当前页码（从 1 开始） */
  page: number;
  /** 每页数量 */
  pageSize: number;
  /** 总记录数 */
  total: number;
  /** 总页数 */
  totalPages: number;
  /** 是否有上一页 */
  hasPrevious: boolean;
  /** 是否有下一页 */
  hasNext: boolean;
}

/**
 * 分页链接接口
 * 用于 API 响应中的分页导航链接
 *
 * @example
 * ```typescript
 * const links: PaginationLinks = {
 *   first: '/api/users?page=1&pageSize=10',
 *   prev: '/api/users?page=1&pageSize=10',
 *   next: '/api/users?page=3&pageSize=10',
 *   last: '/api/users?page=10&pageSize=10'
 * };
 * ```
 */
export interface PaginationLinks {
  /** 第一页链接 */
  first?: string;
  /** 上一页链接 */
  prev?: string;
  /** 下一页链接 */
  next?: string;
  /** 最后一页链接 */
  last?: string;
}

/**
 * 分页范围接口
 * 表示当前页的数据范围
 *
 * @example
 * ```typescript
 * const range: PaginationRange = {
 *   start: 1,
 *   end: 10,
 *   total: 100
 * };
 * // 表示：第 1-10 条，共 100 条
 * ```
 */
export interface PaginationRange {
  /** 起始记录索引（从 1 开始） */
  start: number;
  /** 结束记录索引 */
  end: number;
  /** 总记录数 */
  total: number;
}

/**
 * 分页响应数据接口
 * 包含数据列表和分页元数据
 *
 * @template T 数据项类型
 *
 * @example
 * ```typescript
 * const paginatedData: PaginatedData<User> = {
 *   items: [
 *     { id: 1, name: 'John' },
 *     { id: 2, name: 'Jane' }
 *   ],
 *   meta: {
 *     page: 1,
 *     pageSize: 10,
 *     total: 100,
 *     totalPages: 10,
 *     hasPrevious: false,
 *     hasNext: true
 *   }
 * };
 * ```
 */
export interface PaginatedData<T> {
  /** 数据列表 */
  items: T[];
  /** 分页元数据 */
  meta: PaginationMeta;
}

/**
 * 分页响应接口
 * 包含数据列表、分页元数据和可选的分页链接
 *
 * @template T 数据项类型
 *
 * @example
 * ```typescript
 * const paginatedResponse: PaginatedResponse<User> = {
 *   items: [...],
 *   meta: {...},
 *   links: {...}
 * };
 * ```
 */
export interface PaginatedResponse<T> extends PaginatedData<T> {
  /** 分页链接（可选） */
  links?: PaginationLinks;
}

/**
 * 分页参数接口
 * 用于接收分页查询参数
 *
 * @example
 * ```typescript
 * const params: PaginationParams = {
 *   page: 1,
 *   pageSize: 10
 * };
 * ```
 */
export interface PaginationParams {
  /** 页码（从 1 开始） */
  page?: number;
  /** 每页数量 */
  pageSize?: number;
}

/**
 * 验证后的分页参数接口
 * 经过验证和默认值处理的分页参数
 */
export interface ValidatedPaginationParams {
  /** 页码（从 1 开始） */
  page: number;
  /** 每页数量 */
  pageSize: number;
}
