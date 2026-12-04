import { Controller, Get, Post, Put, Body, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiOkResponse } from '@nestjs/swagger';
import { UsersService } from './users.service';
import { WechatLoginDto, UpdateUserProfileDto, GetUserProfileDto } from './dto';
import { IdDto } from '@/common/dto';

@ApiTags('用户管理')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('wechat/login')
  @ApiOperation({ summary: '微信小程序登录' })
  @ApiOkResponse({ description: '登录成功' })
  async wechatLogin(@Body() dto: WechatLoginDto) {
    return this.usersService.wechatLogin(dto);
  }

  @Get('profile')
  @ApiOperation({ summary: '获取用户资料' })
  @ApiOkResponse({ description: '获取成功' })
  async getUserProfile(@Query() dto: GetUserProfileDto) {
    return this.usersService.getUserProfile(dto);
  }

  @Put(':id/profile')
  @ApiOperation({ summary: '更新用户资料' })
  @ApiOkResponse({ description: '更新成功' })
  async updateUserProfile(
    @Param() params: IdDto,
    @Body() dto: UpdateUserProfileDto,
  ) {
    return this.usersService.updateUserProfile(params.id, dto);
  }

  @Get(':id')
  @ApiOperation({ summary: '获取用户详情' })
  @ApiOkResponse({ description: '获取成功' })
  async getUserById(@Param() params: IdDto) {
    return this.usersService.getUserById(params.id);
  }
}
