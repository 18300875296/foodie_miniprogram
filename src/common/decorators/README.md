# 装饰器模块 (Decorators)

装饰器模块提供了常用的装饰器，用于简化认证授权、API 文档生成等功能。

## 目录结构

```
src/common/decorators/
├── public.decorator.ts           # 公开接口装饰器
├── roles.decorator.ts            # 角色装饰器
├── permissions.decorator.ts      # 权限装饰器
├── current-user.decorator.ts     # 当前用户装饰器
├── skip-validation.decorator.ts  # 跳过验证装饰器
├── api-response.decorator.ts     # API 响应装饰器（Swagger）
├── index.ts                      # 导出文件
└── README.md                     # 本文档
```

## 功能说明

### 1. 认证相关装饰器

#### 1.1 `@Public()` - 公开接口装饰器

标记接口为公开接口，跳过 JWT 认证守卫。

**使用场景**：
- 登录接口
- 注册接口
- 公开的 API 接口

**使用示例**：

```typescript
import { Controller, Post } from '@nestjs/common';
import { Public } from '../common/decorators';

@Controller('auth')
export class AuthController {
  @Public()
  @Post('login')
  login() {
    // 此接口不需要认证
  }

  @Public()
  @Post('register')
  register() {
    // 此接口不需要认证
  }
}
```

#### 1.2 `@Roles(...roles)` - 角色装饰器

标记接口所需的用户角色。支持多个角色，满足任一角色即可访问（OR 关系）。

**使用场景**：
- 需要特定角色才能访问的接口
- 管理员接口
- 特定权限的接口

**使用示例**：

```typescript
import { Controller, Get } from '@nestjs/common';
import { Roles } from '../common/decorators';

@Controller('admin')
export class AdminController {
  @Roles('admin')
  @Get('users')
  getUsers() {
    // 只有 admin 角色可以访问
  }

  @Roles('admin', 'moderator')
  @Get('posts')
  getPosts() {
    // admin 或 moderator 角色可以访问
  }
}
```

**配合守卫使用**：

```typescript
// 在守卫中检查角色
import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from '../common/decorators';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<string[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!requiredRoles) {
      return true;
    }

    const { user } = context.switchToHttp().getRequest();
    return requiredRoles.some((role) => user.roles?.includes(role));
  }
}
```

#### 1.3 `@Permissions(...permissions)` - 权限装饰器

标记接口所需的用户权限。支持多个权限，满足任一权限即可访问（OR 关系）。

**使用场景**：
- 基于权限的访问控制
- 细粒度的权限管理
- RBAC 权限系统

**使用示例**：

```typescript
import { Controller, Get, Post } from '@nestjs/common';
import { Permissions } from '../common/decorators';

@Controller('articles')
export class ArticleController {
  @Permissions('read:article')
  @Get(':id')
  getArticle() {
    // 需要 read:article 权限
  }

  @Permissions('write:article', 'admin:article')
  @Post()
  createArticle() {
    // 需要 write:article 或 admin:article 权限
  }
}
```

**配合守卫使用**：

```typescript
// 在守卫中检查权限
import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { PERMISSIONS_KEY } from '../common/decorators';

@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredPermissions = this.reflector.getAllAndOverride<string[]>(
      PERMISSIONS_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (!requiredPermissions) {
      return true;
    }

    const { user } = context.switchToHttp().getRequest();
    return requiredPermissions.some((permission) =>
      user.permissions?.includes(permission),
    );
  }
}
```

#### 1.4 `@CurrentUser()` - 当前用户装饰器

在控制器方法中获取当前登录用户信息。

**使用场景**：
- 获取当前用户信息
- 获取当前用户 ID
- 获取当前用户的特定字段

**使用示例**：

```typescript
import { Controller, Get } from '@nestjs/common';
import { CurrentUser } from '../common/decorators';

@Controller('users')
export class UserController {
  @Get('profile')
  getProfile(@CurrentUser() user: any) {
    // 获取完整的用户信息
    return user;
  }

  @Get('my-id')
  getMyId(@CurrentUser('id') userId: string) {
    // 只获取用户 ID
    return { id: userId };
  }

  @Get('my-email')
  getMyEmail(@CurrentUser('email') email: string) {
    // 只获取用户邮箱
    return { email };
  }
}
```

**类型定义**：

```typescript
// 建议定义用户类型
interface User {
  id: string;
  email: string;
  username: string;
  roles?: string[];
  permissions?: string[];
}

@Get('profile')
getProfile(@CurrentUser() user: User) {
  return user;
}
```

### 2. 其他实用装饰器

#### 2.1 `@SkipValidation()` - 跳过验证装饰器

标记接口跳过全局验证管道。

**使用场景**：
- 需要手动处理验证的场景
- 需要自定义验证逻辑的场景
- 临时跳过验证的场景（不推荐）

**使用示例**：

```typescript
import { Controller, Post, Body } from '@nestjs/common';
import { SkipValidation } from '../common/decorators';

@Controller('users')
export class UserController {
  @SkipValidation()
  @Post('special')
  specialEndpoint(@Body() data: any) {
    // 此接口跳过全局验证
    // 需要手动验证数据
  }
}
```

**注意**：使用此装饰器时，需要手动验证数据，确保数据安全。

#### 2.2 Swagger API 响应装饰器

用于 Swagger 文档中标记 API 响应格式。这些装饰器需要安装 `@nestjs/swagger` 包。

**安装 Swagger**：

```bash
npm install @nestjs/swagger
```

**配置 Swagger**：

项目已经集成了 Swagger 配置，在 `src/config/swagger.config.ts` 中。Swagger 会在应用启动时自动初始化（如果已安装 `@nestjs/swagger`）。

**环境变量配置**（可选）：

在 `.env` 文件中可以配置以下选项：

```env
# Swagger 配置
SWAGGER_ENABLED=true                    # 是否启用 Swagger（默认：true）
SWAGGER_PATH=api                        # Swagger UI 路径（默认：api）
SWAGGER_TITLE=Learning MiniProgram API  # API 标题
SWAGGER_DESCRIPTION=学习小程序 API 文档  # API 描述
SWAGGER_VERSION=1.0                     # API 版本
SWAGGER_TAGS=users,articles,questions  # API 标签（逗号分隔）
SWAGGER_SERVER_URL=http://localhost:8090 # 服务器地址
```

**访问 Swagger UI**：

启动应用后，访问以下地址：
- Swagger UI: `http://localhost:8090/api`（路径可通过 `SWAGGER_PATH` 配置）
- JSON 文档: `http://localhost:8090/api-json`
- YAML 文档: `http://localhost:8090/api-yaml`

**使用示例**：

```typescript
import { Controller, Get } from '@nestjs/common';
import {
  ApiPaginatedResponse,
  ApiErrorResponse,
  ApiSuccessResponse,
} from '../common/decorators';
import { UserDto } from './dto/user.dto';

@Controller('users')
export class UserController {
  @ApiPaginatedResponse(UserDto, '用户列表')
  @Get()
  findAll() {
    // 返回分页数据
  }

  @ApiSuccessResponse(UserDto, '用户信息')
  @ApiErrorResponse(404, '用户不存在')
  @Get(':id')
  findOne(@Param('id') id: string) {
    // 返回用户数据
  }
}
```

**装饰器说明**：

- `@ApiPaginatedResponse(model, description)` - 标记分页响应
  - `model`: 数据模型类（必需）
  - `description`: 响应描述（可选，默认：'分页响应'）
  
- `@ApiSuccessResponse(model?, description)` - 标记成功响应
  - `model`: 数据模型类（可选）
  - `description`: 响应描述（可选，默认：'成功响应'）
  
- `@ApiErrorResponse(statusCode, description, example?)` - 标记错误响应
  - `statusCode`: HTTP 状态码（必需）
  - `description`: 错误描述（可选，默认：'错误响应'）
  - `example`: 错误示例对象（可选）

**Swagger 官方装饰器**：

除了自定义装饰器，你还可以使用 `@nestjs/swagger` 提供的官方装饰器：

```typescript
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('users')  // 标记控制器标签
@Controller('users')
export class UserController {
  @ApiOperation({ summary: '获取用户列表' })  // 操作描述
  @ApiBearerAuth('JWT-auth')  // 标记需要 JWT 认证
  @Get()
  findAll() {
    // ...
  }
}
```

**注意**：
- 如果未安装 `@nestjs/swagger`，这些装饰器将不会生效，但不会报错
- Swagger 配置遵循官方文档的最佳实践，使用工厂方法 `SwaggerModule.createDocument()` 生成文档
- 支持 JWT Bearer Token 认证，在 Swagger UI 中可以输入 Token 进行测试

## 完整使用示例

### 示例 1：认证和授权

```typescript
import { Controller, Get, Post, Body } from '@nestjs/common';
import {
  Public,
  Roles,
  Permissions,
  CurrentUser,
} from '../common/decorators';

@Controller('articles')
export class ArticleController {
  // 公开接口
  @Public()
  @Get('public')
  getPublicArticles() {
    return [];
  }

  // 需要登录
  @Get('my-articles')
  getMyArticles(@CurrentUser('id') userId: string) {
    return this.service.findByUserId(userId);
  }

  // 需要 admin 角色
  @Roles('admin')
  @Get('all')
  getAllArticles() {
    return this.service.findAll();
  }

  // 需要特定权限
  @Permissions('write:article')
  @Post()
  createArticle(@Body() dto: CreateArticleDto) {
    return this.service.create(dto);
  }
}
```

### 示例 2：配合守卫使用

```typescript
// main.ts 或 app.module.ts
import { APP_GUARD } from '@nestjs/core';
import { JwtAuthGuard } from './common/guards/jwt-auth.guard';
import { RolesGuard } from './common/guards/roles.guard';

@Module({
  providers: [
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard, // 全局 JWT 认证守卫
    },
    {
      provide: APP_GUARD,
      useClass: RolesGuard, // 全局角色守卫
    },
  ],
})
export class AppModule {}
```

### 示例 3：Swagger 文档

```typescript
import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import {
  ApiPaginatedResponse,
  ApiSuccessResponse,
  ApiErrorResponse,
} from '../common/decorators';
import { UserDto } from './dto/user.dto';
import { CreateUserDto } from './dto/create-user.dto';

@Controller('users')
export class UserController {
  @ApiPaginatedResponse(UserDto, '用户列表（分页）')
  @Get()
  findAll(@Query() query: PageDto) {
    return this.service.findAll(query);
  }

  @ApiSuccessResponse(UserDto, '用户信息')
  @ApiErrorResponse(404, '用户不存在')
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @ApiSuccessResponse(UserDto, '创建用户成功')
  @ApiErrorResponse(400, '创建用户失败')
  @Post()
  create(@Body() dto: CreateUserDto) {
    return this.service.create(dto);
  }
}
```

## 最佳实践

### 1. 认证装饰器使用

- ✅ 使用 `@Public()` 标记所有不需要认证的接口
- ✅ 使用 `@Roles()` 进行角色级别的访问控制
- ✅ 使用 `@Permissions()` 进行权限级别的访问控制
- ✅ 使用 `@CurrentUser()` 获取当前用户信息，而不是从请求中手动提取

### 2. 验证装饰器使用

- ⚠️ 谨慎使用 `@SkipValidation()`，只在特殊场景下使用
- ✅ 优先使用全局验证管道，而不是跳过验证

### 3. Swagger 装饰器使用

- ✅ 为所有接口添加 Swagger 装饰器，提高 API 文档质量
- ✅ 使用 `@ApiPaginatedResponse()` 标记分页接口
- ✅ 使用 `@ApiErrorResponse()` 标记可能的错误响应

### 4. 类型安全

- ✅ 为 `@CurrentUser()` 定义类型，而不是使用 `any`
- ✅ 使用 TypeScript 类型检查，确保类型安全

## 注意事项

1. **装饰器顺序**：装饰器的执行顺序是从下到上，从右到左
2. **守卫配合**：装饰器需要配合相应的守卫使用才能生效
3. **Swagger 依赖**：Swagger 装饰器需要安装 `@nestjs/swagger` 包
4. **类型定义**：建议为所有装饰器定义类型，提高代码可维护性

## 相关模块

- [守卫模块](../guards/README.md) - 认证和授权守卫
- [管道模块](../pipes/README.md) - 数据验证管道
- [拦截器模块](../interceptors/README.md) - 响应拦截器
- [过滤器模块](../filters/README.md) - 异常过滤器

## 总结

装饰器模块提供了丰富的装饰器，用于简化认证授权、API 文档生成等功能。合理使用这些装饰器可以：

- 提高代码可读性
- 简化认证授权逻辑
- 自动生成 API 文档
- 提高开发效率

建议在项目中统一使用这些装饰器，保持代码风格的一致性。

