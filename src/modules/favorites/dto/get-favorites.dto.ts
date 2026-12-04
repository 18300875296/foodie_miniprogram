import { IsOptional, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { PageDto } from '@/common/dto';

export enum FavoriteSortBy {
  CREATE_TIME = 'createTime',
  RESTAURANT_RATING = 'restaurantRating',
  RESTAURANT_NAME = 'restaurantName',
}

export class GetFavoritesDto extends PageDto {
  @ApiProperty({
    description: '排序方式',
    enum: FavoriteSortBy,
    required: false,
  })
  @IsOptional()
  @IsEnum(FavoriteSortBy)
  sortBy?: FavoriteSortBy;
}
