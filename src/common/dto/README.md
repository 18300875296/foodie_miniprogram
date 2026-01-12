# DTO 模块使用文档

## 概述

DTO（Data Transfer Object）模块提供了通用的数据传输对象，用于统一处理请求参数和响应数据。所有 DTO 都使用 `class-validator` 进行数据验证，并使用 `@nestjs/swagger` 生成 API 文档。

## 目录结构

```
src/common/dto/
├── page.dto.ts              # 分页请求和响应 DTO
├── id.dto.ts                # ID 参数 DTO
├── date-range.dto.ts        # 日期范围 DTO
├── index.ts                 # 导出文件
└── README.md                # 本文档
```

## 一、分页 DTO

### 1.1 PageDto - 分页请求 DTO

用于接收分页查询参数，包含页码和每页数量。

#### 属性说明

- `page?: number` - 页码（从 1 开始），默认值为 1
- `pageSize?: number` - 每页数量，默认值为 10，最大值为 100

#### 辅助方法

- `get skip()` - 获取跳过的记录数（用于数据库查询）
- `get take()` - 获取每页数量（用于数据库查询）

#### 使用示例

```typescript
import { Controller, Get, Query } from '@nestjs/common';
import { PageDto } from '../common/dto';
import { ApiPaginatedResponse } from '../common/decorators';

@Controller('users')
export class UserController {
  @Get()
  @ApiPaginatedResponse(UserDto, '用户列表')
  async findAll(@Query() query: PageDto) {
    const { page = 1, pageSize = 10 } = query;
    
    // 使用 skip 和 take 进行数据库查询
    const users = await this.userService.findMany({
      skip: query.skip,
      take: query.take,
    });
    
    const total = await this.userService.count();
    
    // 返回分页响应
    return PageResponseDto.create(users, total, page, pageSize);
  }
}
```

#### 验证规则

- `page` 必须是整数，且大于 0
- `pageSize` 必须是整数，且大于 0，最大值为 100

#### Swagger 文档

在 Swagger UI 中，分页参数会自动显示为可选参数，并带有默认值和验证规则说明。

### 1.2 PageResponseDto - 分页响应 DTO

用于返回分页查询结果，包含数据列表和分页元数据。

#### 属性说明

- `items: T[]` - 数据列表
- `meta` - 分页元数据
  - `page: number` - 当前页码
  - `pageSize: number` - 每页数量
  - `total: number` - 总记录数
  - `totalPages: number` - 总页数

#### 静态方法

- `PageResponseDto.create<T>(items, total, page, pageSize)` - 创建分页响应对象

#### 使用示例

```typescript
import { PageResponseDto } from '../common/dto';

// 在服务层或控制器中使用
const users = await this.userService.findMany({ skip: 0, take: 10 });
const total = await this.userService.count();

return PageResponseDto.create(users, total, 1, 10);
```

#### 响应格式

```json
{
  "success": true,
  "code": 200,
  "data": {
    "items": [
      { "id": 1, "name": "用户1" },
      { "id": 2, "name": "用户2" }
    ],
    "meta": {
      "page": 1,
      "pageSize": 10,
      "total": 100,
      "totalPages": 10
    }
  },
  "timestamp": "2024-01-01T00:00:00.000Z",
  "path": "/users"
}
```

## 二、ID DTO

### 2.1 IdDto - 字符串 ID DTO

用于接收路径参数或查询参数中的字符串类型 ID。

#### 属性说明

- `id: string` - ID（字符串类型）

#### 使用示例

```typescript
import { Controller, Get, Param } from '@nestjs/common';
import { IdDto } from '../common/dto';

@Controller('users')
export class UserController {
  @Get(':id')
  async findOne(@Param() params: IdDto) {
    return this.userService.findOne(params.id);
  }
}
```

#### 验证规则

- `id` 不能为空
- `id` 必须是字符串

### 2.2 NumericIdDto - 数字 ID DTO

用于接收路径参数或查询参数中的数字类型 ID。

#### 属性说明

- `id: number` - ID（数字类型）

#### 使用示例

```typescript
import { Controller, Get, Param } from '@nestjs/common';
import { NumericIdDto } from '../common/dto';

@Controller('articles')
export class ArticleController {
  @Get(':id')
  async findOne(@Param() params: NumericIdDto) {
    return this.articleService.findOne(params.id);
  }
}
```

#### 验证规则

- `id` 不能为空
- `id` 必须是整数
- `id` 必须大于 0

## 三、日期范围 DTO

### 3.1 DateRangeDto - 日期范围 DTO

用于接收日期范围查询参数，支持开始日期和结束日期。

#### 属性说明

- `startDate?: string` - 开始日期（ISO 8601 格式）
- `endDate?: string` - 结束日期（ISO 8601 格式）

#### 辅助方法

- `validateRange()` - 验证日期范围的逻辑（确保结束日期不早于开始日期）
- `getStartDate()` - 获取开始日期的 Date 对象
- `getEndDate()` - 获取结束日期的 Date 对象

#### 使用示例

```typescript
import { Controller, Get, Query } from '@nestjs/common';
import { DateRangeDto } from '../common/dto';

@Controller('articles')
export class ArticleController {
  @Get()
  async findByDateRange(@Query() query: DateRangeDto) {
    const { startDate, endDate } = query;
    
    // 验证日期范围
    if (startDate && endDate && !query.validateRange()) {
      throw new BadRequestException('结束日期不能早于开始日期');
    }
    
    // 使用日期范围查询
    return this.articleService.findByDateRange(
      query.getStartDate(),
      query.getEndDate(),
    );
  }
}
```

#### 验证规则

- `startDate` 和 `endDate` 都是可选的
- 如果提供了 `startDate`，则 `endDate` 不能为空
- 日期格式必须是 ISO 8601 格式（如：`2024-01-01T00:00:00.000Z`）

#### 日期格式示例

- ISO 8601 格式：`2024-01-01T00:00:00.000Z`
- 日期字符串：`2024-01-01`
- 日期时间字符串：`2024-01-01T12:00:00`

## 四、完整示例

### 4.1 分页查询示例

```typescript
import { Controller, Get, Query } from '@nestjs/common';
import { PageDto, PageResponseDto } from '../common/dto';
import { ApiPaginatedResponse } from '../common/decorators';

@Controller('users')
export class UserController {
  @Get()
  @ApiPaginatedResponse(UserDto, '用户列表')
  async findAll(@Query() query: PageDto) {
    const users = await this.userService.findMany({
      skip: query.skip,
      take: query.take,
    });
    
    const total = await this.userService.count();
    
    return PageResponseDto.create(users, total, query.page ?? 1, query.pageSize ?? 10);
  }
}
```

### 4.2 带日期范围的分页查询示例

```typescript
import { Controller, Get, Query } from '@nestjs/common';
import { PageDto, DateRangeDto, PageResponseDto } from '../common/dto';
import { ApiPaginatedResponse } from '../common/decorators';

@Controller('articles')
export class ArticleController {
  @Get()
  @ApiPaginatedResponse(ArticleDto, '文章列表')
  async findAll(
    @Query() pageDto: PageDto,
    @Query() dateRangeDto: DateRangeDto,
  ) {
    // 验证日期范围
    if (dateRangeDto.startDate && dateRangeDto.endDate) {
      if (!dateRangeDto.validateRange()) {
        throw new BadRequestException('结束日期不能早于开始日期');
      }
    }
    
    const articles = await this.articleService.findMany({
      skip: pageDto.skip,
      take: pageDto.take,
      startDate: dateRangeDto.getStartDate(),
      endDate: dateRangeDto.getEndDate(),
    });
    
    const total = await this.articleService.count({
      startDate: dateRangeDto.getStartDate(),
      endDate: dateRangeDto.getEndDate(),
    });
    
    return PageResponseDto.create(
      articles,
      total,
      pageDto.page ?? 1,
      pageDto.pageSize ?? 10,
    );
  }
}
```

### 4.3 根据 ID 查询示例

```typescript
import { Controller, Get, Param } from '@nestjs/common';
import { IdDto } from '../common/dto';

@Controller('users')
export class UserController {
  @Get(':id')
  async findOne(@Param() params: IdDto) {
    return this.userService.findOne(params.id);
  }
}
```

## 五、验证和错误处理

所有 DTO 都使用 `class-validator` 进行自动验证。如果验证失败，会返回统一的错误响应格式：

```json
{
  "success": false,
  "code": 400,
  "message": "验证失败",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "path": "/users",
  "statusCode": 400,
  "details": [
    {
      "field": "page",
      "value": "0",
      "constraints": {
        "min": "页码必须大于 0"
      }
    }
  ]
}
```

## 六、与 Swagger 集成

所有 DTO 都使用 `@nestjs/swagger` 装饰器，会自动在 Swagger UI 中生成 API 文档：

- 参数说明和示例
- 验证规则说明
- 数据类型和格式说明

## 七、最佳实践

1. **使用 PageDto 进行分页查询**
   - 始终使用 `PageDto` 接收分页参数
   - 使用 `skip` 和 `take` 属性进行数据库查询
   - 使用 `PageResponseDto.create()` 创建分页响应

2. **使用 IdDto 接收 ID 参数**
   - 根据 ID 类型选择合适的 DTO（字符串或数字）
   - 在路径参数中使用 `@Param()` 装饰器

3. **使用 DateRangeDto 进行日期范围查询**
   - 始终验证日期范围的有效性
   - 使用辅助方法获取 Date 对象

4. **组合使用多个 DTO**
   - 可以在同一个控制器方法中组合使用多个 DTO
   - 例如：分页 + 日期范围 + 其他查询条件

## 八、注意事项

1. **默认值处理**
   - `PageDto` 的 `page` 和 `pageSize` 有默认值（1 和 10）
   - 在使用时可以使用空值合并运算符：`query.page ?? 1`

2. **类型转换**
   - 查询参数默认是字符串类型
   - 使用 `@Type(() => Number)` 装饰器进行类型转换
   - 全局验证管道会自动处理类型转换

3. **日期格式**
   - 日期必须使用 ISO 8601 格式
   - 可以使用 `getStartDate()` 和 `getEndDate()` 方法获取 Date 对象

4. **验证顺序**
   - 验证在数据转换之后进行
   - 确保类型转换正确后再进行验证

## 九、扩展 DTO

如果需要创建新的 DTO，可以参考以下模板：

```typescript
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional, MinLength } from 'class-validator';

export class CustomDto {
  @ApiProperty({
    description: '字段描述',
    example: '示例值',
  })
  @IsString({ message: '字段必须是字符串' })
  @MinLength(1, { message: '字段不能为空' })
  field!: string;

  @ApiPropertyOptional({
    description: '可选字段描述',
    example: '可选值',
  })
  @IsOptional()
  @IsString()
  optionalField?: string;
}
```

## 十、总结

DTO 模块提供了通用的数据传输对象，简化了请求参数的处理和验证。通过使用这些 DTO，可以：

- ✅ 统一请求参数格式
- ✅ 自动进行数据验证
- ✅ 自动生成 Swagger 文档
- ✅ 减少重复代码
- ✅ 提高代码可维护性

建议在所有控制器中使用这些 DTO，确保 API 的一致性和可靠性。

