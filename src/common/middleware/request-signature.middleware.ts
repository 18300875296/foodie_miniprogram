import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { ConfigService } from '@nestjs/config';
import { createHmac } from 'crypto';
import { BusinessException } from '../filters/business-exception';

/**
 * 请求签名验证中间件
 * 用于防止请求伪造，验证请求的完整性和真实性
 *
 * 功能：
 * 1. 验证请求签名（可选，通过环境变量控制）
 * 2. 验证请求时间戳（防止重放攻击）
 * 3. 验证请求体完整性
 *
 * 签名算法：
 * - 使用HMAC-SHA256算法
 * - 签名内容：method + path + timestamp + body
 * - 密钥：从环境变量读取
 *
 * 请求头要求：
 * - X-Timestamp: 请求时间戳（Unix时间戳，秒）
 * - X-Signature: 请求签名（HMAC-SHA256）
 *
 * @example
 * ```typescript
 * // 在 main.ts 中注册（可选）
 * app.use(RequestSignatureMiddleware);
 *
 * // 环境变量配置
 * REQUEST_SIGNATURE_ENABLED=true
 * REQUEST_SIGNATURE_SECRET=your-secret-key
 * REQUEST_SIGNATURE_TTL=300  // 时间戳有效期（秒）
 * ```
 */
@Injectable()
export class RequestSignatureMiddleware implements NestMiddleware {
  private readonly enabled: boolean;
  private readonly secret: string;
  private readonly ttl: number; // 时间戳有效期（秒）

  constructor(private configService: ConfigService) {
    this.enabled =
      this.configService.get<string>('REQUEST_SIGNATURE_ENABLED', 'false') ===
      'true';
    this.secret =
      this.configService.get<string>('REQUEST_SIGNATURE_SECRET') || '';
    this.ttl = this.configService.get<number>('REQUEST_SIGNATURE_TTL', 300);

    if (this.enabled && !this.secret) {
      throw new Error(
        'REQUEST_SIGNATURE_SECRET is required when REQUEST_SIGNATURE_ENABLED is true',
      );
    }
  }

  /**
   * 中间件处理函数
   */
  use(req: Request, res: Response, next: NextFunction): void {
    // 如果未启用签名验证，直接通过
    if (!this.enabled) {
      return next();
    }

    // 跳过GET请求和健康检查等公开接口
    if (this.shouldSkip(req)) {
      return next();
    }

    try {
      // 验证时间戳
      this.validateTimestamp(req);

      // 验证签名
      this.validateSignature(req);

      // 验证通过，继续处理
      next();
    } catch (error) {
      if (error instanceof BusinessException) {
        throw error;
      }
      throw BusinessException.unauthorized('请求签名验证失败');
    }
  }

  /**
   * 判断是否应该跳过签名验证
   */
  private shouldSkip(req: Request): boolean {
    // GET请求通常不需要签名验证
    if (req.method === 'GET') {
      return true;
    }

    // 健康检查等公开接口
    const publicPaths = ['/health', '/metrics', '/api'];
    return publicPaths.some((path) => req.path.startsWith(path));
  }

  /**
   * 验证时间戳
   */
  private validateTimestamp(req: Request): void {
    const timestamp = req.headers['x-timestamp'] as string;

    if (!timestamp) {
      throw BusinessException.badRequest('缺少请求时间戳（X-Timestamp）');
    }

    const timestampNum = parseInt(timestamp, 10);
    if (isNaN(timestampNum)) {
      throw BusinessException.badRequest('请求时间戳格式错误');
    }

    const now = Math.floor(Date.now() / 1000);
    const diff = Math.abs(now - timestampNum);

    // 检查时间戳是否在有效期内
    if (diff > this.ttl) {
      throw BusinessException.badRequest(
        `请求时间戳已过期（允许误差：${this.ttl}秒）`,
      );
    }
  }

  /**
   * 验证签名
   */
  private validateSignature(req: Request): void {
    const signature = req.headers['x-signature'] as string;
    const timestamp = req.headers['x-timestamp'] as string;

    if (!signature) {
      throw BusinessException.badRequest('缺少请求签名（X-Signature）');
    }

    // 计算期望的签名
    const expectedSignature = this.calculateSignature(req, timestamp);

    // 使用时间安全比较（防止时序攻击）
    if (!this.timingSafeEqual(signature, expectedSignature)) {
      throw BusinessException.unauthorized('请求签名验证失败');
    }
  }

  /**
   * 计算请求签名
   */
  private calculateSignature(req: Request, timestamp: string): string {
    // 获取请求体（如果是JSON）
    let body = '';
    if (req.body && typeof req.body === 'object') {
      body = JSON.stringify(req.body);
    } else if (req.body) {
      body = String(req.body);
    }

    // 构建签名字符串：method + path + timestamp + body
    const signString = `${req.method}${req.path}${timestamp}${body}`;

    // 使用HMAC-SHA256计算签名
    const hmac = createHmac('sha256', this.secret);
    hmac.update(signString);
    return hmac.digest('hex');
  }

  /**
   * 时间安全比较（防止时序攻击）
   */
  private timingSafeEqual(a: string, b: string): boolean {
    if (a.length !== b.length) {
      return false;
    }

    let result = 0;
    for (let i = 0; i < a.length; i++) {
      result |= a.charCodeAt(i) ^ b.charCodeAt(i);
    }

    return result === 0;
  }
}
