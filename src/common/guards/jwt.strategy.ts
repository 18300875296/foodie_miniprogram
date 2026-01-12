import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { JwtPayload, RequestWithUser } from '../types/request.type';

/**
 * JWT 策略
 * 用于验证和解析JWT Token
 *
 * 注意：此策略需要配合JwtModule使用
 * 在实际项目中，你可能需要从数据库验证用户是否存在
 */
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private configService: ConfigService) {
    super({
      // 从请求头中提取Token
      // 支持格式: Authorization: Bearer <token>
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),

      // 是否忽略Token过期（建议设为false，由守卫处理过期）
      ignoreExpiration: false,

      // JWT密钥（从环境变量读取）
      secretOrKey:
        configService.get<string>('JWT_SECRET') ||
        configService.get<string>('JWT_SECRET_KEY') ||
        'your-secret-key-change-in-production',
    });
  }

  /**
   * 验证Token并返回用户信息
   * 此方法会在Token验证成功后自动调用
   *
   * @param payload JWT Payload（Token中存储的数据）
   * @returns 用户信息，会被附加到 request.user
   */
  async validate(payload: JwtPayload): Promise<RequestWithUser['user']> {
    // 验证payload是否包含必要信息
    if (!payload.sub) {
      throw new UnauthorizedException('Token中缺少用户信息');
    }

    // 构建用户对象
    // 注意：在实际项目中，你可能需要从数据库查询用户信息
    // 这里直接使用payload中的数据，你可以根据需要扩展
    const user: RequestWithUser['user'] = {
      ...payload,
      id: payload.sub, // 兼容id字段
    };

    // 如果需要从数据库验证用户，可以这样做：
    // const user = await this.userService.findById(payload.sub);
    // if (!user) {
    //   throw new UnauthorizedException('用户不存在');
    // }
    // return user;

    return user;
  }
}
