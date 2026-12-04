import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiOkResponse } from '@nestjs/swagger';
import { RecommendationsService } from './recommendations.service';
import {
  GetRecommendationsDto,
  LocationBasedRecommendDto,
  TimeBasedRecommendDto,
  PreferenceBasedRecommendDto,
} from './dto';

@ApiTags('推荐系统')
@Controller('recommendations')
export class RecommendationsController {
  constructor(
    private readonly recommendationsService: RecommendationsService,
  ) {}

  @Post()
  @ApiOperation({ summary: '综合推荐' })
  @ApiOkResponse({ description: '推荐成功' })
  async getRecommendations(@Body() dto: GetRecommendationsDto) {
    return this.recommendationsService.getRecommendations(dto);
  }

  @Post('location')
  @ApiOperation({ summary: '基于位置的推荐' })
  @ApiOkResponse({ description: '推荐成功' })
  async getLocationBasedRecommend(@Body() dto: LocationBasedRecommendDto) {
    return this.recommendationsService.getLocationBasedRecommend(dto);
  }

  @Post('time')
  @ApiOperation({ summary: '基于时间的推荐' })
  @ApiOkResponse({ description: '推荐成功' })
  async getTimeBasedRecommend(@Body() dto: TimeBasedRecommendDto) {
    return this.recommendationsService.getTimeBasedRecommend(dto);
  }

  @Post('preference')
  @ApiOperation({ summary: '基于偏好的推荐' })
  @ApiOkResponse({ description: '推荐成功' })
  async getPreferenceBasedRecommend(@Body() dto: PreferenceBasedRecommendDto) {
    return this.recommendationsService.getPreferenceBasedRecommend(dto);
  }
}
