# Utils 模块使用文档

## 概述

Utils 模块提供了常用的工具函数，包括响应构建、分页、日期处理和字符串处理等功能。所有工具函数都是静态方法，可以直接调用，无需实例化。

## 目录结构

```
src/common/utils/
├── response.util.ts          # 响应构建工具
├── pagination.util.ts        # 分页工具
├── date.util.ts              # 日期工具
├── string.util.ts            # 字符串工具
├── index.ts                  # 导出文件
└── README.md                 # 本文档
```

## 一、响应构建工具 (ResponseUtil)

### 1.1 功能说明

`ResponseUtil` 提供了构建统一响应格式的静态方法，用于在控制器中快速构建标准化的 API 响应。

### 1.2 方法列表

#### `success<T>(data, message?, code?, request?)`

构建成功响应。

**参数：**
- `data: T` - 响应数据
- `message?: string` - 可选的成功消息
- `code: number = 200` - HTTP 状态码，默认为 200
- `request?: Request` - Express 请求对象（可选，用于获取路径）

**示例：**

```typescript
import { ResponseUtil } from '../common/utils';
import { Request } from 'express';

@Get()
findAll(@Req() request: Request) {
  const data = { users: [] };
  return ResponseUtil.success(data, '获取成功', 200, request);
}
```

#### `created<T>(data, message?, request?)`

构建创建成功响应（201）。

**示例：**

```typescript
@Post()
create(@Body() dto: CreateUserDto, @Req() request: Request) {
  const user = await this.userService.create(dto);
  return ResponseUtil.created(user, '创建成功', request);
}
```

#### `updated<T>(data, message?, request?)`

构建更新成功响应（200）。

**示例：**

```typescript
@Put(':id')
update(@Param('id') id: string, @Body() dto: UpdateUserDto, @Req() request: Request) {
  const user = await this.userService.update(id, dto);
  return ResponseUtil.updated(user, '更新成功', request);
}
```

#### `deleted(message?, request?)`

构建删除成功响应（200）。

**示例：**

```typescript
@Delete(':id')
delete(@Param('id') id: string, @Req() request: Request) {
  await this.userService.delete(id);
  return ResponseUtil.deleted('删除成功', request);
}
```

#### `empty(message?, code?, request?)`

构建空响应（无数据）。

**示例：**

```typescript
@Get('check')
check(@Req() request: Request) {
  return ResponseUtil.empty('检查完成', 200, request);
}
```

#### `noContent(request?)`

构建无内容响应（204）。

**示例：**

```typescript
@Delete(':id')
delete(@Param('id') id: string, @Req() request: Request) {
  await this.userService.delete(id);
  return ResponseUtil.noContent(request);
}
```

### 1.3 响应格式

所有方法返回的响应格式如下：

```typescript
{
  success: true,
  code: number,
  message?: string,
  data: T,
  timestamp: string,
  path: string
}
```

**注意：** 如果使用了 `TransformInterceptor`，响应会被自动包装，通常不需要手动使用 `ResponseUtil`。但在某些特殊场景下（如需要自定义响应格式），可以使用这些工具方法。

## 二、分页工具 (PaginationUtil)

### 2.1 功能说明

`PaginationUtil` 提供了分页相关的辅助函数，用于计算分页元数据、验证参数等。

### 2.2 方法列表

#### `calculateMeta(page, pageSize, total)`

计算分页元数据。

**参数：**
- `page: number` - 当前页码（从 1 开始）
- `pageSize: number` - 每页数量
- `total: number` - 总记录数

**返回：**

```typescript
{
  page: number,
  pageSize: number,
  total: number,
  totalPages: number,
  hasPrevious: boolean,
  hasNext: boolean
}
```

**示例：**

```typescript
import { PaginationUtil } from '../common/utils';

const meta = PaginationUtil.calculateMeta(1, 10, 100);
// {
//   page: 1,
//   pageSize: 10,
//   total: 100,
//   totalPages: 10,
//   hasPrevious: false,
//   hasNext: true
// }
```

#### `calculateSkip(page, pageSize)`

计算跳过的记录数（用于数据库查询）。

**示例：**

```typescript
const skip = PaginationUtil.calculateSkip(2, 10);
// 10 (跳过第一页的 10 条记录)
```

#### `validateParams(page?, pageSize?, maxPageSize?)`

验证分页参数，确保参数在有效范围内。

**参数：**
- `page?: number` - 页码
- `pageSize?: number` - 每页数量
- `maxPageSize: number = 100` - 最大每页数量

**返回：**

```typescript
{
  page: number,
  pageSize: number
}
```

**示例：**

```typescript
const { page, pageSize } = PaginationUtil.validateParams(0, 200, 100);
// { page: 1, pageSize: 100 } (自动修正为有效值)
```

#### `createResponse<T>(items, total, page, pageSize)`

创建分页响应对象（扩展版本，包含更多元数据）。

**示例：**

```typescript
const users = await this.userService.findMany({ skip: 0, take: 10 });
const total = await this.userService.count();

return PaginationUtil.createResponse(users, total, 1, 10);
```

#### `getRange(page, pageSize, total)`

获取分页范围（用于显示 "第 X-Y 条，共 Z 条"）。

**返回：**

```typescript
{
  start: number,
  end: number,
  total: number
}
```

**示例：**

```typescript
const range = PaginationUtil.getRange(2, 10, 100);
// { start: 11, end: 20, total: 100 }
```

#### `generateLinks(baseUrl, page, pageSize, totalPages)`

生成分页链接（用于 API 响应中的链接）。

**返回：**

```typescript
{
  first?: string,
  prev?: string,
  next?: string,
  last?: string
}
```

**示例：**

```typescript
const links = PaginationUtil.generateLinks('/api/users', 2, 10, 10);
// {
//   first: '/api/users?page=1&pageSize=10',
//   prev: '/api/users?page=1&pageSize=10',
//   next: '/api/users?page=3&pageSize=10',
//   last: '/api/users?page=10&pageSize=10'
// }
```

## 三、日期工具 (DateUtil)

### 3.1 功能说明

`DateUtil` 提供了日期相关的辅助函数，包括格式化、计算、比较等功能。

### 3.2 方法列表

#### `format(date, format?)`

格式化日期。

**参数：**
- `date: Date | string` - 日期对象或日期字符串
- `format: string = 'YYYY-MM-DD HH:mm:ss'` - 格式化模板

**支持的格式占位符：**
- `YYYY` - 年份（4 位）
- `MM` - 月份（2 位，01-12）
- `DD` - 日期（2 位，01-31）
- `HH` - 小时（2 位，00-23）
- `mm` - 分钟（2 位，00-59）
- `ss` - 秒（2 位，00-59）

**示例：**

```typescript
import { DateUtil } from '../common/utils';

DateUtil.format(new Date(), 'YYYY-MM-DD');
// "2024-01-01"

DateUtil.format(new Date(), 'YYYY-MM-DD HH:mm:ss');
// "2024-01-01 12:00:00"
```

#### `startOfToday()` / `endOfToday()`

获取今天的开始/结束时间。

**示例：**

```typescript
const start = DateUtil.startOfToday();
// 2024-01-01 00:00:00

const end = DateUtil.endOfToday();
// 2024-01-01 23:59:59.999
```

#### `startOfDay(date)` / `endOfDay(date)`

获取指定日期的开始/结束时间。

**示例：**

```typescript
const date = new Date('2024-01-15');
const start = DateUtil.startOfDay(date);
// 2024-01-15 00:00:00

const end = DateUtil.endOfDay(date);
// 2024-01-15 23:59:59.999
```

#### `startOfWeek()` / `endOfWeek()`

获取本周的开始/结束时间（周一到周日）。

**示例：**

```typescript
const start = DateUtil.startOfWeek();
// 本周一 00:00:00

const end = DateUtil.endOfWeek();
// 本周日 23:59:59.999
```

#### `startOfMonth()` / `endOfMonth()`

获取本月的开始/结束时间。

**示例：**

```typescript
const start = DateUtil.startOfMonth();
// 本月 1 号 00:00:00

const end = DateUtil.endOfMonth();
// 本月最后一天 23:59:59.999
```

#### `startOfYear()` / `endOfYear()`

获取本年的开始/结束时间。

**示例：**

```typescript
const start = DateUtil.startOfYear();
// 本年 1 月 1 日 00:00:00

const end = DateUtil.endOfYear();
// 本年 12 月 31 日 23:59:59.999
```

#### `diffInDays(date1, date2)` / `diffInHours(date1, date2)` / `diffInMinutes(date1, date2)`

计算两个日期之间的差值。

**示例：**

```typescript
const date1 = new Date('2024-01-01');
const date2 = new Date('2024-01-11');

DateUtil.diffInDays(date1, date2);
// 10

DateUtil.diffInHours(date1, date2);
// 240

DateUtil.diffInMinutes(date1, date2);
// 14400
```

#### `addDays(date, days)` / `addHours(date, hours)` / `addMinutes(date, minutes)`

添加时间。

**示例：**

```typescript
const date = new Date('2024-01-01');

DateUtil.addDays(date, 7);
// 2024-01-08

DateUtil.addHours(date, 24);
// 2024-01-02

DateUtil.addMinutes(date, 60);
// 2024-01-01 01:00:00
```

#### `isToday(date)` / `isSameDay(date1, date2)`

判断日期。

**示例：**

```typescript
DateUtil.isToday(new Date());
// true

DateUtil.isSameDay(new Date('2024-01-01'), new Date('2024-01-01'));
// true
```

#### `toISOString(date)` / `fromISOString(isoString)`

ISO 8601 格式转换。

**示例：**

```typescript
const date = new Date();
const iso = DateUtil.toISOString(date);
// "2024-01-01T12:00:00.000Z"

const date2 = DateUtil.fromISOString(iso);
// Date 对象
```

#### `getRelativeTime(date)`

获取相对时间描述（如：刚刚、1分钟前、2小时前等）。

**示例：**

```typescript
const date = new Date(Date.now() - 5 * 60 * 1000); // 5 分钟前
DateUtil.getRelativeTime(date);
// "5分钟前"
```

## 四、字符串工具 (StringUtil)

### 4.1 功能说明

`StringUtil` 提供了字符串相关的辅助函数，包括大小写转换、命名转换、验证等功能。

### 4.2 方法列表

#### `capitalize(str)` / `uncapitalize(str)`

首字母大小写转换。

**示例：**

```typescript
import { StringUtil } from '../common/utils';

StringUtil.capitalize('hello');
// "Hello"

StringUtil.uncapitalize('Hello');
// "hello"
```

#### `camelToSnake(str)` / `snakeToCamel(str)`

驼峰命名与下划线命名互转。

**示例：**

```typescript
StringUtil.camelToSnake('userName');
// "user_name"

StringUtil.snakeToCamel('user_name');
// "userName"
```

#### `camelToKebab(str)` / `kebabToCamel(str)`

驼峰命名与短横线命名互转。

**示例：**

```typescript
StringUtil.camelToKebab('userName');
// "user-name"

StringUtil.kebabToCamel('user-name');
// "userName"
```

#### `truncate(str, maxLength, suffix?)`

截断字符串。

**示例：**

```typescript
StringUtil.truncate('Hello World', 8);
// "Hello..."
```

#### `removeWhitespace(str)` / `normalizeWhitespace(str)`

处理空白字符。

**示例：**

```typescript
StringUtil.removeWhitespace('Hello   World');
// "HelloWorld"

StringUtil.normalizeWhitespace('Hello   World');
// "Hello World"
```

#### `random(length, chars?)` / `randomNumeric(length)` / `randomAlpha(length)`

生成随机字符串。

**示例：**

```typescript
StringUtil.random(10);
// "aB3dE5fG7h"

StringUtil.randomNumeric(6);
// "123456"

StringUtil.randomAlpha(8);
// "AbCdEfGh"
```

#### `isEmpty(str)` / `isNotEmpty(str)`

判断字符串是否为空。

**示例：**

```typescript
StringUtil.isEmpty('');
// true

StringUtil.isEmpty('  ');
// true

StringUtil.isNotEmpty('hello');
// true
```

#### `isEmail(str)` / `isUrl(str)` / `isPhone(str)`

验证字符串格式。

**示例：**

```typescript
StringUtil.isEmail('user@example.com');
// true

StringUtil.isUrl('https://example.com');
// true

StringUtil.isPhone('13800138000');
// true
```

#### `extractNumbers(str)` / `extractFirstNumber(str)`

提取数字。

**示例：**

```typescript
StringUtil.extractNumbers('abc123def456');
// [123, 456]

StringUtil.extractFirstNumber('abc123def456');
// 123
```

#### `stripHtml(str)` / `escapeHtml(str)` / `unescapeHtml(str)`

HTML 处理。

**示例：**

```typescript
StringUtil.stripHtml('<p>Hello</p>');
// "Hello"

StringUtil.escapeHtml('<div>');
// "&lt;div&gt;"

StringUtil.unescapeHtml('&lt;div&gt;');
// "<div>"
```

#### `byteLength(str)` / `truncateByBytes(str, maxByteLength, suffix?)`

字节长度处理。

**示例：**

```typescript
StringUtil.byteLength('Hello 世界');
// 11 (UTF-8 编码)

StringUtil.truncateByBytes('Hello 世界', 8);
// "Hello ..."
```

#### `toCamelCase(str)` / `toPascalCase(str)` / `toKebabCase(str)` / `toSnakeCase(str)`

命名格式转换。

**示例：**

```typescript
StringUtil.toCamelCase('hello world');
// "helloWorld"

StringUtil.toPascalCase('hello world');
// "HelloWorld"

StringUtil.toKebabCase('hello world');
// "hello-world"

StringUtil.toSnakeCase('hello world');
// "hello_world"
```

## 五、完整示例

### 5.1 控制器中使用工具函数

```typescript
import { Controller, Get, Query, Req } from '@nestjs/common';
import { Request } from 'express';
import { PageDto, PageResponseDto } from '../common/dto';
import { PaginationUtil, DateUtil, StringUtil } from '../common/utils';

@Controller('users')
export class UserController {
  @Get()
  async findAll(
    @Query() query: PageDto,
    @Req() request: Request,
  ) {
    // 验证分页参数
    const { page, pageSize } = PaginationUtil.validateParams(
      query.page,
      query.pageSize,
    );

    // 查询数据
    const users = await this.userService.findMany({
      skip: PaginationUtil.calculateSkip(page, pageSize),
      take: pageSize,
    });

    const total = await this.userService.count();

    // 创建分页响应
    return PaginationUtil.createResponse(users, total, page, pageSize);
  }

  @Get('search')
  async search(
    @Query('keyword') keyword: string,
    @Query() query: PageDto,
  ) {
    // 验证和清理关键词
    if (StringUtil.isEmpty(keyword)) {
      throw new BadRequestException('关键词不能为空');
    }

    const cleanKeyword = StringUtil.normalizeWhitespace(keyword);

    // 查询数据
    const users = await this.userService.search(cleanKeyword, {
      skip: query.skip,
      take: query.take,
    });

    const total = await this.userService.countSearch(cleanKeyword);

    return PageResponseDto.create(users, total, query.page ?? 1, query.pageSize ?? 10);
  }

  @Get('recent')
  async getRecent() {
    // 获取最近 7 天的数据
    const startDate = DateUtil.addDays(new Date(), -7);
    const endDate = new Date();

    const users = await this.userService.findByDateRange(startDate, endDate);

    return users;
  }
}
```

### 5.2 服务中使用工具函数

```typescript
import { Injectable } from '@nestjs/common';
import { DateUtil, StringUtil } from '../common/utils';

@Injectable()
export class UserService {
  async formatUserData(user: User) {
    return {
      ...user,
      // 格式化日期
      createdAt: DateUtil.format(user.createdAt, 'YYYY-MM-DD HH:mm:ss'),
      // 转换命名格式
      displayName: StringUtil.capitalize(user.name),
      // 截断描述
      description: StringUtil.truncate(user.description, 100),
    };
  }

  async generateUsername(email: string) {
    // 从邮箱提取用户名
    const username = email.split('@')[0];
    // 转换为驼峰命名
    return StringUtil.toCamelCase(username);
  }
}
```

## 六、最佳实践

1. **使用工具函数减少重复代码**
   - 优先使用工具函数而不是自己实现
   - 保持代码风格一致

2. **注意性能**
   - 工具函数都是纯函数，可以安全使用
   - 对于频繁调用的场景，考虑缓存结果

3. **类型安全**
   - 所有工具函数都有完整的 TypeScript 类型定义
   - 利用类型推断减少类型注解

4. **错误处理**
   - 工具函数会抛出异常（如无效的日期格式）
   - 在调用时注意捕获和处理异常

## 七、注意事项

1. **响应工具与拦截器**
   - 如果使用了 `TransformInterceptor`，通常不需要手动使用 `ResponseUtil`
   - 但在特殊场景下（如需要自定义响应格式），可以使用

2. **日期处理**
   - 所有日期函数都使用本地时区
   - ISO 8601 格式使用 UTC 时区

3. **字符串处理**
   - 字符串函数都是纯函数，不会修改原字符串
   - 注意 Unicode 字符的字节长度计算

4. **分页工具**
   - 分页页码从 1 开始（不是 0）
   - 注意验证分页参数的有效性

## 八、总结

Utils 模块提供了丰富的工具函数，可以大大简化日常开发工作：

- ✅ **响应构建工具** - 快速构建统一格式的 API 响应
- ✅ **分页工具** - 处理分页相关的计算和验证
- ✅ **日期工具** - 处理日期格式化、计算、比较等
- ✅ **字符串工具** - 处理字符串转换、验证、格式化等

建议在开发中优先使用这些工具函数，保持代码的一致性和可维护性。

