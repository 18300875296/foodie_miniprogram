import { Controller, Get, Post, Put, Body, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiOkResponse } from '@nestjs/swagger';
import { PreferencesService } from './preferences.service';
import {
  CreatePreferenceDto,
  UpdatePreferenceDto,
  UpdateCuisinePreferenceDto,
  UpdateTastePreferenceDto,
  UpdatePricePreferenceDto,
  UpdateDietaryRestrictionsDto,
} from './dto';

@ApiTags('用户偏好设置')
@Controller('preferences')
export class PreferencesController {
  constructor(private readonly preferencesService: PreferencesService) {}

  @Get('user/:userId')
  @ApiOperation({ summary: '获取用户偏好设置' })
  @ApiOkResponse({ description: '获取成功' })
  async getUserPreferences(@Param('userId') userId: string) {
    return this.preferencesService.getUserPreferences(userId);
  }

  @Post('user/:userId')
  @ApiOperation({ summary: '创建用户偏好设置' })
  @ApiOkResponse({ description: '创建成功' })
  async createPreference(
    @Param('userId') userId: string,
    @Body() dto: CreatePreferenceDto,
  ) {
    return this.preferencesService.createPreference(userId, dto);
  }

  @Put('user/:userId')
  @ApiOperation({ summary: '更新用户偏好设置' })
  @ApiOkResponse({ description: '更新成功' })
  async updatePreference(
    @Param('userId') userId: string,
    @Body() dto: UpdatePreferenceDto,
  ) {
    return this.preferencesService.updatePreference(userId, dto);
  }

  @Put('user/:userId/cuisines')
  @ApiOperation({ summary: '更新菜系偏好' })
  @ApiOkResponse({ description: '更新成功' })
  async updateCuisinePreference(
    @Param('userId') userId: string,
    @Body() dto: UpdateCuisinePreferenceDto,
  ) {
    return this.preferencesService.updateCuisinePreference(userId, dto);
  }

  @Put('user/:userId/taste')
  @ApiOperation({ summary: '更新口味偏好' })
  @ApiOkResponse({ description: '更新成功' })
  async updateTastePreference(
    @Param('userId') userId: string,
    @Body() dto: UpdateTastePreferenceDto,
  ) {
    return this.preferencesService.updateTastePreference(userId, dto);
  }

  @Put('user/:userId/price')
  @ApiOperation({ summary: '更新价格偏好' })
  @ApiOkResponse({ description: '更新成功' })
  async updatePricePreference(
    @Param('userId') userId: string,
    @Body() dto: UpdatePricePreferenceDto,
  ) {
    return this.preferencesService.updatePricePreference(userId, dto);
  }

  @Put('user/:userId/dietary-restrictions')
  @ApiOperation({ summary: '更新饮食禁忌' })
  @ApiOkResponse({ description: '更新成功' })
  async updateDietaryRestrictions(
    @Param('userId') userId: string,
    @Body() dto: UpdateDietaryRestrictionsDto,
  ) {
    return this.preferencesService.updateDietaryRestrictions(userId, dto);
  }

  @Get('cuisines')
  @ApiOperation({ summary: '获取所有可选菜系' })
  @ApiOkResponse({ description: '获取成功' })
  async getAvailableCuisines() {
    return this.preferencesService.getAvailableCuisines();
  }

  @Get('allergens')
  @ApiOperation({ summary: '获取所有过敏原选项' })
  @ApiOkResponse({ description: '获取成功' })
  async getAvailableAllergens() {
    return this.preferencesService.getAvailableAllergens();
  }
}
