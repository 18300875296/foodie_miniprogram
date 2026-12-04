import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';
import { WechatLoginDto, UpdateUserProfileDto, GetUserProfileDto } from './dto';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * 微信小程序登录
   * @param dto 登录信息
   */
  async wechatLogin(dto: WechatLoginDto) {
    // TODO: 实现微信登录逻辑
    // 1. 调用微信接口验证code
    // 2. 获取openid和session_key
    // 3. 创建或更新用户信息
    // 4. 生成JWT token
    throw new Error('Method not implemented.');
  }

  /**
   * 获取用户资料
   * @param dto 查询参数
   */
  async getUserProfile(dto: GetUserProfileDto) {
    // TODO: 实现获取用户资料逻辑
    throw new Error('Method not implemented.');
  }

  /**
   * 更新用户资料
   * @param userId 用户ID
   * @param dto 更新数据
   */
  async updateUserProfile(userId: string, dto: UpdateUserProfileDto) {
    // TODO: 实现更新用户资料逻辑
    throw new Error('Method not implemented.');
  }

  /**
   * 根据ID获取用户详情
   * @param userId 用户ID
   */
  async getUserById(userId: string) {
    // TODO: 实现获取用户详情逻辑
    throw new Error('Method not implemented.');
  }
}
