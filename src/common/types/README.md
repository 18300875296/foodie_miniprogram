# Types 模块

Types 模块提供了项目中所有通用的 TypeScript 类型定义，确保类型的一致性和可维护性。

## 📁 文件结构

```
src/common/types/
├── api-response.type.ts    # API 响应类型定义
├── pagination.type.ts      # 分页类型定义
├── request.type.ts         # 请求类型扩展
├── index.ts                # 统一导出
└── README.md               # 本文档
```

## 📦 类型定义

### API 响应类型 (`api-response.type.ts`)

#### `ApiResponse<T>`

统一成功响应格式接口。

```typescript
interface ApiResponse<T = unknown> {
  success: true;
  code: number;
  message?: string;
  data: T;
  timestamp: string;
  path: string;
}
```

**使用示例：**

```typescript
import { ApiResponse } from '@/common/types';

// 定义用户响应类型
type UserResponse = ApiResponse<User>;

// 使用
const response: UserResponse = {
  success: true,
  code: 200,
  message: '获取成功',
  data: { id: 1, name: 'John' },
  timestamp: '2024-01-01T00:00:00.000Z',
  path: '/api/users/1'
};
```

#### `ErrorResponse`

统一错误响应格式接口。

```typescript
interface ErrorResponse {
  success: false;
  code: number;
  message: string;
  timestamp: string;
  path: string;
  statusCode: number;
  details?: unknown;
  stack?: string;
}
```

**使用示例：**

```typescript
import { ErrorResponse } from '@/common/types';

const errorResponse: ErrorResponse = {
  success: false,
  code: 400,
  message: '参数错误',
  timestamp: '2024-01-01T00:00:00.000Z',
  path: '/api/users',
  statusCode: 400,
  details: { field: 'email', reason: '格式不正确' }
};
```

#### `ApiResponseUnion<T>`

API 响应联合类型，表示一个 API 响应可能是成功响应或错误响应。

```typescript
type ApiResponseUnion<T = unknown> = ApiResponse<T> | ErrorResponse;
```

**使用示例：**

```typescript
import { ApiResponseUnion } from '@/common/types';

function handleResponse<T>(response: ApiResponseUnion<T>): void {
  if (response.success) {
    // 处理成功响应
    console.log(response.data);
  } else {
    // 处理错误响应
    console.error(response.message);
  }
}
```

### 分页类型 (`pagination.type.ts`)

#### `PaginationMeta`

分页元数据接口。

```typescript
interface PaginationMeta {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
  hasPrevious: boolean;
  hasNext: boolean;
}
```

**使用示例：**

```typescript
import { PaginationMeta } from '@/common/types';

const meta: PaginationMeta = {
  page: 1,
  pageSize: 10,
  total: 100,
  totalPages: 10,
  hasPrevious: false,
  hasNext: true
};
```

#### `PaginationLinks`

分页链接接口。

```typescript
interface PaginationLinks {
  first?: string;
  prev?: string;
  next?: string;
  last?: string;
}
```

**使用示例：**

```typescript
import { PaginationLinks } from '@/common/types';

const links: PaginationLinks = {
  first: '/api/users?page=1&pageSize=10',
  prev: '/api/users?page=1&pageSize=10',
  next: '/api/users?page=3&pageSize=10',
  last: '/api/users?page=10&pageSize=10'
};
```

#### `PaginationRange`

分页范围接口。

```typescript
interface PaginationRange {
  start: number;
  end: number;
  total: number;
}
```

**使用示例：**

```typescript
import { PaginationRange } from '@/common/types';

const range: PaginationRange = {
  start: 1,
  end: 10,
  total: 100
};
// 表示：第 1-10 条，共 100 条
```

#### `PaginatedData<T>`

分页响应数据接口。

```typescript
interface PaginatedData<T> {
  items: T[];
  meta: PaginationMeta;
}
```

**使用示例：**

```typescript
import { PaginatedData } from '@/common/types';

const paginatedData: PaginatedData<User> = {
  items: [
    { id: 1, name: 'John' },
    { id: 2, name: 'Jane' }
  ],
  meta: {
    page: 1,
    pageSize: 10,
    total: 100,
    totalPages: 10,
    hasPrevious: false,
    hasNext: true
  }
};
```

#### `PaginatedResponse<T>`

分页响应接口（包含链接）。

```typescript
interface PaginatedResponse<T> extends PaginatedData<T> {
  links?: PaginationLinks;
}
```

**使用示例：**

```typescript
import { PaginatedResponse } from '@/common/types';

const paginatedResponse: PaginatedResponse<User> = {
  items: [...],
  meta: {...},
  links: {
    first: '/api/users?page=1&pageSize=10',
    next: '/api/users?page=2&pageSize=10',
    last: '/api/users?page=10&pageSize=10'
  }
};
```

#### `PaginationParams`

分页参数接口。

```typescript
interface PaginationParams {
  page?: number;
  pageSize?: number;
}
```

**使用示例：**

```typescript
import { PaginationParams } from '@/common/types';

const params: PaginationParams = {
  page: 1,
  pageSize: 10
};
```

#### `ValidatedPaginationParams`

验证后的分页参数接口。

```typescript
interface ValidatedPaginationParams {
  page: number;
  pageSize: number;
}
```

### 请求类型 (`request.type.ts`)

#### `JwtPayload`

JWT Payload 接口，定义 JWT Token 中存储的用户信息。

```typescript
interface JwtPayload {
  sub: string | number;
  username?: string;
  email?: string;
  roles?: string[];
  type?: string;
  iat?: number;
  exp?: number;
}
```

**使用示例：**

```typescript
import { JwtPayload } from '@/common/types';

const payload: JwtPayload = {
  sub: 1,
  username: 'john',
  email: 'john@example.com',
  roles: ['user', 'admin'],
  type: 'access',
  iat: 1234567890,
  exp: 1234571490
};
```

#### `RequestWithUser`

扩展的 Request 接口，在请求对象上附加用户信息。

```typescript
interface RequestWithUser extends Request {
  user?: JwtPayload & {
    id?: string | number;
  };
}
```

**使用示例：**

```typescript
import { RequestWithUser } from '@/common/types';

@Get('profile')
getProfile(@Req() req: RequestWithUser) {
  // req.user 包含当前登录用户信息
  return req.user;
}
```

## 🔧 使用方式

### 导入类型

```typescript
// 从 types 模块导入
import { ApiResponse, ErrorResponse, PaginationMeta } from '@/common/types';

// 或者从具体文件导入
import { ApiResponse } from '@/common/types/api-response.type';
import { PaginationMeta } from '@/common/types/pagination.type';
```

### 在控制器中使用

```typescript
import { Controller, Get } from '@nestjs/common';
import { ApiResponse } from '@/common/types';
import { User } from '@prisma/client';

@Controller('users')
export class UserController {
  @Get()
  findAll(): ApiResponse<User[]> {
    return {
      success: true,
      code: 200,
      message: '获取成功',
      data: [],
      timestamp: new Date().toISOString(),
      path: '/api/users'
    };
  }
}
```

### 在服务中使用

```typescript
import { Injectable } from '@nestjs/common';
import { PaginationMeta, PaginatedData } from '@/common/types';
import { User } from '@prisma/client';

@Injectable()
export class UserService {
  async findMany(
    page: number,
    pageSize: number,
  ): Promise<PaginatedData<User>> {
    // 查询逻辑...
    return {
      items: [],
      meta: {
        page,
        pageSize,
        total: 0,
        totalPages: 0,
        hasPrevious: false,
        hasNext: false
      }
    };
  }
}
```

### 在守卫中使用

```typescript
import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { RequestWithUser } from '@/common/types';

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<RequestWithUser>();
    return !!request.user;
  }
}
```

## 📝 类型兼容性

为了保持向后兼容，以下类型在原有文件中重新导出：

- `ApiResponse` - 在 `response.util.ts` 和 `transform.interceptor.ts` 中重新导出
- `PaginationMeta` - 在 `pagination.util.ts` 中重新导出
- `ErrorResponse` / `ExceptionResponse` / `HttpExceptionResponse` - 在过滤器中使用

## 🎯 最佳实践

1. **统一使用类型定义**
   - 所有 API 响应类型应使用 `ApiResponse<T>` 或 `ErrorResponse`
   - 所有分页相关类型应使用 `pagination.type.ts` 中定义的类型

2. **类型导入**
   - 优先从 `@/common/types` 统一导入
   - 避免在多个文件中重复定义相同类型

3. **类型扩展**
   - 如需扩展类型，优先使用接口继承或类型交叉
   - 避免修改核心类型定义

4. **类型文档**
   - 为新增类型添加 JSDoc 注释
   - 提供使用示例

## 🔗 相关模块

- [Utils 模块](../utils/README.md) - 工具类，使用类型定义
- [DTO 模块](../dto/README.md) - 数据传输对象，与类型定义配合使用
- [Interceptors 模块](../interceptors/README.md) - 拦截器，使用响应类型
- [Filters 模块](../filters/README.md) - 异常过滤器，使用错误响应类型

## 📚 更多信息

- [TypeScript 官方文档](https://www.typescriptlang.org/docs/)
- [NestJS 类型系统](https://docs.nestjs.com/fundamentals/custom-providers)

