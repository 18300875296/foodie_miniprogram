# 异常过滤器模块

## 概述

异常过滤器模块提供了统一的异常处理机制，确保所有异常都能返回一致的错误响应格式。

## 文件说明

### 1. `business-exception.ts` - 业务异常类

业务异常类用于处理业务逻辑中的异常情况。

#### 使用示例

```typescript
import { BusinessException } from './common/filters/business-exception';

// 创建自定义业务异常
throw new BusinessException('操作失败', 1000, HttpStatus.BAD_REQUEST);

// 使用静态方法创建常见异常
throw BusinessException.notFound('文章不存在');
throw BusinessException.unauthorized('未登录');
throw BusinessException.forbidden('无权限访问');
throw BusinessException.badRequest('参数错误');
throw BusinessException.conflict('资源已存在');
throw BusinessException.internal('服务器错误');
```

#### 静态方法说明

- `BusinessException.notFound()` - 资源未找到 (404)
- `BusinessException.unauthorized()` - 未授权 (401)
- `BusinessException.forbidden()` - 禁止访问 (403)
- `BusinessException.badRequest()` - 参数错误 (400)
- `BusinessException.conflict()` - 资源冲突 (409)
- `BusinessException.internal()` - 内部服务器错误 (500)

### 2. `http-exception.filter.ts` - HTTP异常过滤器

专门处理 NestJS 的 `HttpException` 及其子类（如 `BadRequestException`、`NotFoundException` 等）。

#### 响应格式

```json
{
  "success": false,
  "code": 404,
  "message": "资源未找到",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "path": "/api/articles/123",
  "statusCode": 404,
  "details": {}
}
```

### 3. `all-exceptions.filter.ts` - 全局异常过滤器

捕获所有未处理的异常，包括：

- HTTP 异常（通过 `HttpExceptionFilter` 处理）
- 业务异常（通过 `HttpExceptionFilter` 处理）
- Prisma 数据库错误
- 其他未知异常

#### Prisma 错误处理

过滤器会自动识别并处理 Prisma 错误：

- `P2002` - 唯一约束违反 → 409 Conflict
- `P2025` - 记录未找到 → 404 Not Found
- `P2003` - 外键约束失败 → 400 Bad Request
- `P2014` - 必需关系违反 → 400 Bad Request
- 其他 Prisma 错误 → 500 Internal Server Error

#### 未知异常处理

对于未知异常（非 HTTP 异常、非 Prisma 错误），过滤器会：

- 开发环境：返回详细的错误信息和堆栈
- 生产环境：返回通用的错误消息，隐藏详细信息

#### 响应格式

```json
{
  "success": false,
  "code": 5000,
  "message": "服务器内部错误，请稍后重试",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "path": "/api/articles",
  "statusCode": 500,
  "stack": "Error: ..."  // 仅开发环境
}
```

## 注册方式

全局异常过滤器已在 `main.ts` 中注册：

```typescript
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter';

app.useGlobalFilters(new AllExceptionsFilter(logger, configService));
```

## 错误代码说明

### 业务异常错误代码（1xxx）

- `1000` - 通用业务错误
- `1001` - 资源未找到
- `1002` - 未授权
- `1003` - 禁止访问
- `1004` - 参数错误
- `1005` - 资源冲突
- `1006` - 内部服务器错误

### 数据库错误代码（2xxx）

- `2000` - 通用数据库错误
- `2001` - 唯一约束违反
- `2002` - 记录不存在
- `2003` - 外键约束失败
- `2004` - 必需关系违反

### 系统错误代码（5xxx）

- `5000` - 未知错误

## 日志记录

所有异常都会记录到日志中：

- **警告级别**（warn）：4xx 错误
- **错误级别**（error）：5xx 错误，包含详细的请求信息和堆栈

## 使用建议

1. **业务异常**：使用 `BusinessException` 类，便于前端根据错误代码进行处理
2. **HTTP 异常**：直接使用 NestJS 内置异常类（如 `NotFoundException`、`BadRequestException`）
3. **数据库错误**：通常由 Prisma 抛出，过滤器会自动处理
4. **未知错误**：尽量避免抛出，如果必须抛出，确保记录足够的日志信息

## 测试端点

在 `AppController` 中提供了一些测试端点（仅用于开发测试）：

- `GET /test/exception/not-found` - 测试 404 异常
- `GET /test/exception/bad-request` - 测试 400 异常
- `GET /test/exception/business` - 测试业务异常
- `GET /test/exception/internal` - 测试 500 异常
- `GET /test/exception/unknown` - 测试未知异常

## 注意事项

1. 生产环境不会暴露详细的错误堆栈，保护系统安全
2. 所有异常都会被记录，请确保日志配置正确
3. 错误代码建议在 API 文档中统一说明，便于前端处理

