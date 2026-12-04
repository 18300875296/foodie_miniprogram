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
import { RestaurantsService } from './restaurants.service';
import {
  CreateRestaurantDto,
  UpdateRestaurantDto,
  SearchRestaurantsDto,
  GetRestaurantListDto,
} from './dto';
import { IdDto } from '@/common/dto';

@ApiTags('餐厅管理')
@Controller('restaurants')
export class RestaurantsController {
  constructor(private readonly restaurantsService: RestaurantsService) {}

  @Get()
  @ApiOperation({ summary: '获取餐厅列表' })
  @ApiOkResponse({ description: '获取成功' })
  async getRestaurantList(@Query() dto: GetRestaurantListDto) {
    return this.restaurantsService.getRestaurantList(dto);
  }

  @Get('search')
  @ApiOperation({ summary: '搜索餐厅' })
  @ApiOkResponse({ description: '搜索成功' })
  async searchRestaurants(@Query() dto: SearchRestaurantsDto) {
    return this.restaurantsService.searchRestaurants(dto);
  }

  @Get(':id')
  @ApiOperation({ summary: '获取餐厅详情' })
  @ApiOkResponse({ description: '获取成功' })
  async getRestaurantById(@Param() params: IdDto) {
    return this.restaurantsService.getRestaurantById(params.id);
  }

  @Post()
  @ApiOperation({ summary: '创建餐厅' })
  @ApiOkResponse({ description: '创建成功' })
  async createRestaurant(@Body() dto: CreateRestaurantDto) {
    return this.restaurantsService.createRestaurant(dto);
  }

  @Put(':id')
  @ApiOperation({ summary: '更新餐厅信息' })
  @ApiOkResponse({ description: '更新成功' })
  async updateRestaurant(
    @Param() params: IdDto,
    @Body() dto: UpdateRestaurantDto,
  ) {
    return this.restaurantsService.updateRestaurant(params.id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: '删除餐厅' })
  @ApiOkResponse({ description: '删除成功' })
  async deleteRestaurant(@Param() params: IdDto) {
    return this.restaurantsService.deleteRestaurant(params.id);
  }

  @Get(':id/dishes')
  @ApiOperation({ summary: '获取餐厅菜品列表' })
  @ApiOkResponse({ description: '获取成功' })
  async getRestaurantDishes(@Param() params: IdDto) {
    return this.restaurantsService.getRestaurantDishes(params.id);
  }

  @Get('nearby')
  @ApiOperation({ summary: '获取附近餐厅' })
  @ApiOkResponse({ description: '获取成功' })
  async getNearbyRestaurants(@Query() dto: any) {
    return this.restaurantsService.getNearbyRestaurants(dto);
  }
}
