import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiOkResponse } from '@nestjs/swagger';
import { FavoritesService } from './favorites.service';
import { AddFavoriteDto, GetFavoritesDto } from './dto';
import { IdDto } from '@/common/dto';

@ApiTags('收藏管理')
@Controller('favorites')
export class FavoritesController {
  constructor(private readonly favoritesService: FavoritesService) {}

  @Get('user/:userId')
  @ApiOperation({ summary: '获取用户收藏列表' })
  @ApiOkResponse({ description: '获取成功' })
  async getUserFavorites(
    @Param('userId') userId: string,
    @Query() dto: GetFavoritesDto,
  ) {
    return this.favoritesService.getUserFavorites(userId, dto);
  }

  @Post()
  @ApiOperation({ summary: '添加收藏' })
  @ApiOkResponse({ description: '添加成功' })
  async addFavorite(@Body() dto: AddFavoriteDto) {
    return this.favoritesService.addFavorite(dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: '取消收藏' })
  @ApiOkResponse({ description: '取消成功' })
  async removeFavorite(@Param() params: IdDto) {
    return this.favoritesService.removeFavorite(params.id);
  }

  @Get('check')
  @ApiOperation({ summary: '检查是否已收藏' })
  @ApiOkResponse({ description: '查询成功' })
  async checkFavorite(
    @Query() query: { userId: string; restaurantId: string },
  ) {
    return this.favoritesService.checkFavorite(
      query.userId,
      query.restaurantId,
    );
  }

  @Get('user/:userId/count')
  @ApiOperation({ summary: '获取用户收藏数量' })
  @ApiOkResponse({ description: '获取成功' })
  async getFavoriteCount(@Param('userId') userId: string) {
    return this.favoritesService.getFavoriteCount(userId);
  }

  @Get('user/:userId/recent')
  @ApiOperation({ summary: '获取最近收藏' })
  @ApiOkResponse({ description: '获取成功' })
  async getRecentFavorites(
    @Param('userId') userId: string,
    @Query('limit') limit?: number,
  ) {
    return this.favoritesService.getRecentFavorites(userId, limit);
  }
}
