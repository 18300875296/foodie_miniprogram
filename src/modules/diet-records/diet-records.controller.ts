import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiOkResponse } from '@nestjs/swagger';
import { DietRecordsService } from './diet-records.service';
import {
  CreateDietRecordDto,
  UpdateDietRecordDto,
  GetDietRecordsDto,
  RecognizeFoodDto,
} from './dto';
import { IdDto } from '@/common/dto';

@ApiTags('饮食记录')
@Controller('diet-records')
export class DietRecordsController {
  constructor(private readonly dietRecordsService: DietRecordsService) {}

  @Get()
  @ApiOperation({ summary: '获取饮食记录列表' })
  @ApiOkResponse({ description: '获取成功' })
  async getDietRecords(@Query() dto: GetDietRecordsDto) {
    return this.dietRecordsService.getDietRecords(dto);
  }

  @Get(':id')
  @ApiOperation({ summary: '获取饮食记录详情' })
  @ApiOkResponse({ description: '获取成功' })
  async getDietRecordById(@Param() params: IdDto) {
    return this.dietRecordsService.getDietRecordById(params.id);
  }

  @Post()
  @ApiOperation({ summary: '手动创建饮食记录' })
  @ApiOkResponse({ description: '创建成功' })
  async createDietRecord(@Body() dto: CreateDietRecordDto) {
    return this.dietRecordsService.createDietRecord(dto);
  }

  @Post('recognize')
  @ApiOperation({ summary: '拍照识别食物' })
  @ApiOkResponse({ description: '识别成功' })
  async recognizeFood(@Body() dto: RecognizeFoodDto) {
    return this.dietRecordsService.recognizeFood(dto);
  }

  @Put(':id')
  @ApiOperation({ summary: '更新饮食记录' })
  @ApiOkResponse({ description: '更新成功' })
  async updateDietRecord(
    @Param() params: IdDto,
    @Body() dto: UpdateDietRecordDto,
  ) {
    return this.dietRecordsService.updateDietRecord(params.id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: '删除饮食记录' })
  @ApiOkResponse({ description: '删除成功' })
  async deleteDietRecord(@Param() params: IdDto) {
    return this.dietRecordsService.deleteDietRecord(params.id);
  }

  @Get('user/:userId/today')
  @ApiOperation({ summary: '获取今日饮食记录' })
  @ApiOkResponse({ description: '获取成功' })
  async getTodayRecords(@Param('userId') userId: string) {
    return this.dietRecordsService.getTodayRecords(userId);
  }

  @Get('user/:userId/statistics')
  @ApiOperation({ summary: '获取用户饮食统计' })
  @ApiOkResponse({ description: '获取成功' })
  async getUserDietStatistics(
    @Param('userId') userId: string,
    @Query() query: any,
  ) {
    return this.dietRecordsService.getUserDietStatistics(userId, query);
  }
}
