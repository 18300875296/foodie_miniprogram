import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiOkResponse } from '@nestjs/swagger';
import { NutritionService } from './nutrition.service';
import { GetNutritionStatsDto, GetNutritionReportDto } from './dto';

@ApiTags('营养统计')
@Controller('nutrition')
export class NutritionController {
  constructor(private readonly nutritionService: NutritionService) {}

  @Get('user/:userId/daily')
  @ApiOperation({ summary: '获取用户每日营养统计' })
  @ApiOkResponse({ description: '获取成功' })
  async getDailyNutritionStats(
    @Param('userId') userId: string,
    @Query() dto: GetNutritionStatsDto,
  ) {
    return this.nutritionService.getDailyNutritionStats(userId, dto);
  }

  @Get('user/:userId/weekly')
  @ApiOperation({ summary: '获取用户每周营养统计' })
  @ApiOkResponse({ description: '获取成功' })
  async getWeeklyNutritionStats(
    @Param('userId') userId: string,
    @Query() dto: GetNutritionStatsDto,
  ) {
    return this.nutritionService.getWeeklyNutritionStats(userId, dto);
  }

  @Get('user/:userId/monthly')
  @ApiOperation({ summary: '获取用户每月营养统计' })
  @ApiOkResponse({ description: '获取成功' })
  async getMonthlyNutritionStats(
    @Param('userId') userId: string,
    @Query() dto: GetNutritionStatsDto,
  ) {
    return this.nutritionService.getMonthlyNutritionStats(userId, dto);
  }

  @Get('user/:userId/report')
  @ApiOperation({ summary: '生成营养健康报告' })
  @ApiOkResponse({ description: '生成成功' })
  async generateNutritionReport(
    @Param('userId') userId: string,
    @Query() dto: GetNutritionReportDto,
  ) {
    return this.nutritionService.generateNutritionReport(userId, dto);
  }

  @Get('user/:userId/trends')
  @ApiOperation({ summary: '获取营养趋势分析' })
  @ApiOkResponse({ description: '获取成功' })
  async getNutritionTrends(
    @Param('userId') userId: string,
    @Query() dto: GetNutritionStatsDto,
  ) {
    return this.nutritionService.getNutritionTrends(userId, dto);
  }

  @Get('user/:userId/goals')
  @ApiOperation({ summary: '获取营养目标达成情况' })
  @ApiOkResponse({ description: '获取成功' })
  async getNutritionGoals(@Param('userId') userId: string) {
    return this.nutritionService.getNutritionGoals(userId);
  }

  @Get('food/:foodName')
  @ApiOperation({ summary: '查询食物营养信息' })
  @ApiOkResponse({ description: '获取成功' })
  async getFoodNutrition(@Param('foodName') foodName: string) {
    return this.nutritionService.getFoodNutrition(foodName);
  }
}
