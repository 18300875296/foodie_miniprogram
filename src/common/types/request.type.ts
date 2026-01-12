import { Request } from 'express';

/**
 * JWT Payload 接口
 * 定义JWT Token中存储的用户信息
 */
export interface JwtPayload {
  /** 用户ID */
  sub: string | number;
  /** 用户名 */
  username?: string;
  /** 用户邮箱 */
  email?: string;
  /** 用户角色列表 */
  roles?: string[];
  /** Token 类型（access/refresh） */
  type?: string;
  /** 签发时间 */
  iat?: number;
  /** 过期时间 */
  exp?: number;
}

/**
 * 扩展的 Request 接口
 * 在请求对象上附加用户信息
 */
export interface RequestWithUser extends Request {
  /** 请求ID（由RequestIdMiddleware生成） */
  id?: string;
  /** 当前登录用户信息 */
  user?: JwtPayload & {
    /** 用户ID（兼容sub字段） */
    id?: string | number;
  };
}
