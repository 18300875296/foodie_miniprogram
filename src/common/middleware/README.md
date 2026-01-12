# 中间件模块 (Middleware)

中间件模块提供了请求处理的基础功能，包括请求标识和请求签名验证。

## 📁 文件结构

```
src/common/middleware/
├── request-id.middleware.ts        # 请求ID中间件
├── request-signature.middleware.ts  # 请求签名验证中间件
├── index.ts                        # 导出文件
└── README.md                       # 本文档
```

## 🚀 快速开始

### 1. 请求ID中间件

请求ID中间件为每个请求生成唯一的标识符，用于请求追踪和日志关联。

#### 功能特性

- ✅ 自动为每个请求生成唯一ID（UUID v4）
- ✅ 支持从请求头读取已有请求ID（用于分布式追踪）
- ✅ 将请求ID添加到响应头（`X-Request-Id`）
- ✅ 将请求ID附加到请求对象（`request.id`）

#### 使用方式

中间件已在 `main.ts` 中全局注册，无需额外配置。

```typescript
import { Controller, Get, Req } from '@nestjs/common';
import { Request } from 'express';

@Controller('api')
export class ApiController {
  @Get('test')
  test(@Req() req: Request & { id: string }) {
    // 访问请求ID
    console.log(req.id); // 例如: "550e8400-e29b-41d4-a716-446655440000"
    
    return {
      requestId: req.id,
      message: 'success',
    };
  }
}
```

#### 客户端使用

客户端可以在请求头中传递已有的请求ID（用于分布式追踪）：

```typescript
// 前端请求示例
fetch('/api/test', {
  headers: {
    'X-Request-Id': 'your-existing-request-id',
  },
});
```

服务器会：
- 如果请求头中有 `X-Request-Id`，使用它
- 如果没有，生成新的请求ID
- 响应头中会包含 `X-Request-Id`

### 2. 请求签名验证中间件

请求签名验证中间件用于防止请求伪造，验证请求的完整性和真实性。

#### 功能特性

- ✅ 验证请求签名（HMAC-SHA256）
- ✅ 验证请求时间戳（防止重放攻击）
- ✅ 验证请求体完整性
- ✅ 可选的签名验证（通过环境变量控制）
- ✅ 自动跳过GET请求和公开接口

#### 配置

在 `.env` 文件中配置：

```env
# 启用请求签名验证
REQUEST_SIGNATURE_ENABLED=true

# 签名密钥（必须设置）
REQUEST_SIGNATURE_SECRET=your-secret-key-change-in-production

# 时间戳有效期（秒，默认300秒）
REQUEST_SIGNATURE_TTL=300
```

#### 签名算法

签名使用 HMAC-SHA256 算法：

1. **签名字符串组成**：
   ```
   method + path + timestamp + body
   ```

2. **计算签名**：
   ```typescript
   const signString = `${method}${path}${timestamp}${body}`;
   const signature = hmac('sha256', secret).update(signString).digest('hex');
   ```

#### 客户端实现

```typescript
import { createHmac } from 'crypto';

function generateSignature(
  method: string,
  path: string,
  timestamp: string,
  body: string,
  secret: string,
): string {
  const signString = `${method}${path}${timestamp}${body}`;
  const hmac = createHmac('sha256', secret);
  hmac.update(signString);
  return hmac.digest('hex');
}

// 发送请求
async function sendRequest() {
  const method = 'POST';
  const path = '/api/submit';
  const body = JSON.stringify({ data: 'test' });
  const timestamp = Math.floor(Date.now() / 1000).toString();
  const secret = 'your-secret-key';

  const signature = generateSignature(method, path, timestamp, body, secret);

  const response = await fetch('http://api.example.com/api/submit', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Timestamp': timestamp,
      'X-Signature': signature,
    },
    body: body,
  });

  return response.json();
}
```

#### 跳过签名验证

以下情况会自动跳过签名验证：

1. GET 请求
2. 健康检查接口（`/health`、`/metrics`、`/api`）

## 📖 使用示例

### 完整示例

```typescript
import { Controller, Post, Body, Req } from '@nestjs/common';
import { Request } from 'express';

@Controller('api')
export class ApiController {
  @Post('submit')
  submit(
    @Body() data: { name: string },
    @Req() req: Request & { id: string },
  ) {
    // 访问请求ID
    console.log('Request ID:', req.id);

    // 处理业务逻辑
    return {
      requestId: req.id,
      success: true,
      data: data,
    };
  }
}
```

## ⚠️ 注意事项

### 1. 请求ID

- 请求ID是全局唯一的，用于请求追踪
- 建议在日志中记录请求ID，方便问题排查
- 客户端可以通过响应头获取请求ID

### 2. 请求签名验证

- **安全性**：签名密钥必须保密，不要泄露给客户端
- **时间同步**：确保客户端和服务器时间同步，避免时间戳验证失败
- **性能影响**：签名验证会增加一定的计算开销，建议对关键接口启用
- **生产环境**：建议在生产环境中启用签名验证

### 3. 时间戳有效期

- 默认时间戳有效期为 300 秒（5分钟）
- 如果客户端和服务器时间不同步，可以适当增加有效期
- 时间戳有效期过短可能导致正常请求被拒绝

## 🔍 错误处理

### 请求签名验证失败

如果请求签名验证失败，会抛出以下异常：

```typescript
{
  success: false,
  code: 1002, // 未授权
  message: "请求签名验证失败",
  timestamp: "2024-01-01T00:00:00.000Z",
  path: "/api/submit"
}
```

常见错误：

1. **缺少请求时间戳**：`缺少请求时间戳（X-Timestamp）`
2. **时间戳格式错误**：`请求时间戳格式错误`
3. **时间戳已过期**：`请求时间戳已过期（允许误差：300秒）`
4. **缺少请求签名**：`缺少请求签名（X-Signature）`
5. **签名验证失败**：`请求签名验证失败`

## 🎯 最佳实践

1. **请求ID**：
   - 在所有日志中记录请求ID
   - 在错误响应中包含请求ID
   - 使用请求ID进行分布式追踪

2. **请求签名**：
   - 对敏感接口启用签名验证
   - 定期轮换签名密钥
   - 使用HTTPS传输，保护签名密钥
   - 在客户端安全存储签名密钥（如使用环境变量）

3. **性能优化**：
   - 对公开接口禁用签名验证
   - 使用缓存减少签名计算开销
   - 考虑使用Redis存储签名验证结果

