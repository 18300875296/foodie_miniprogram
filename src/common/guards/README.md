# 守卫模块 (Guards)

守卫模块提供了认证和授权功能，用于保护API接口，确保只有经过认证和授权的用户才能访问。

## 📁 文件结构

```
src/common/guards/
├── jwt-auth.guard.ts      # JWT 认证守卫
├── jwt.strategy.ts        # JWT 策略（Passport策略）
├── roles.guard.ts         # 角色守卫
├── permissions.guard.ts   # 权限守卫
├── index.ts               # 导出文件
└── README.md              # 本文档
```

## 🚀 快速开始

### 1. 安装依赖

```bash
npm install @nestjs/jwt @nestjs/passport passport passport-jwt
npm install --save-dev @types/passport-jwt
```

### 2. 配置 JWT 模块

在 `app.module.ts` 或专门的认证模块中配置 JwtModule：

```typescript
import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtStrategy } from './common/guards/jwt.strategy';

@Module({
  imports: [
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET') || 'your-secret-key',
        signOptions: {
          expiresIn: configService.get<string>('JWT_EXPIRES_IN') || '7d',
        },
      }),
      inject: [ConfigService],
    }),
  ],
  providers: [JwtStrategy],
  exports: [JwtModule],
})
export class AuthModule {}
```

### 3. 配置环境变量

在 `.env` 文件中添加：

```env
JWT_SECRET=your-super-secret-key-change-in-production
JWT_EXPIRES_IN=7d
```

### 4. 注册全局守卫（可选）

在 `main.ts` 中注册全局JWT认证守卫：

```typescript
import { JwtAuthGuard } from './common/guards';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // 注册全局JWT认证守卫
  // 注意：使用@Public()装饰器的接口会自动跳过认证
  app.useGlobalGuards(new JwtAuthGuard(new Reflector()));
  
  await app.listen(3000);
}
```

## 📖 使用指南

### JWT 认证守卫

JWT认证守卫用于验证请求中的JWT Token，确保请求来自已登录用户。

#### 全局使用

```typescript
// main.ts
app.useGlobalGuards(new JwtAuthGuard(new Reflector()));
```

#### 控制器级别使用

```typescript
import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../common/guards';

@Controller('users')
@UseGuards(JwtAuthGuard)
export class UserController {
  @Get('profile')
  getProfile() {
    // 需要认证
  }
}
```

#### 方法级别使用

```typescript
import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../common/guards';

@Controller('users')
export class UserController {
  @Get('public')
  getPublic() {
    // 不需要认证
  }

  @UseGuards(JwtAuthGuard)
  @Get('profile')
  getProfile() {
    // 需要认证
  }
}
```

### 公开接口装饰器

使用 `@Public()` 装饰器标记不需要认证的接口：

```typescript
import { Controller, Post } from '@nestjs/common';
import { Public } from '../common/decorators';

@Controller('auth')
export class AuthController {
  @Public()
  @Post('login')
  login() {
    // 登录接口不需要认证
  }

  @Public()
  @Post('register')
  register() {
    // 注册接口不需要认证
  }
}
```

### 角色守卫

角色守卫用于基于角色的访问控制（RBAC）。

#### 使用方式

```typescript
import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard, RolesGuard } from '../common/guards';
import { Roles } from '../common/decorators';

@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AdminController {
  @Roles('admin')
  @Get('users')
  getUsers() {
    // 只有admin角色可以访问
  }

  @Roles('admin', 'moderator')
  @Get('posts')
  getPosts() {
    // admin或moderator角色可以访问（OR关系）
  }
}
```

#### 角色验证逻辑

- 使用 `@Roles()` 装饰器指定所需角色
- 多个角色是 **OR** 关系（满足任一角色即可）
- 用户角色信息从 `request.user.roles` 获取
- 角色信息应该在JWT Token的payload中，或在验证时从数据库查询

### 权限守卫

权限守卫用于基于权限的访问控制。

#### 使用方式

```typescript
import { Controller, Get, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard, PermissionsGuard } from '../common/guards';
import { Permissions } from '../common/decorators';

@Controller('articles')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class ArticleController {
  @Permissions('read:article')
  @Get(':id')
  getArticle() {
    // 需要 read:article 权限
  }

  @Permissions('write:article')
  @Post()
  createArticle() {
    // 需要 write:article 权限
  }

  @Permissions('write:article', 'admin:article')
  @Put(':id')
  updateArticle() {
    // 需要 write:article 或 admin:article 权限
  }
}
```

#### 权限验证逻辑

- 使用 `@Permissions()` 装饰器指定所需权限
- 多个权限是 **OR** 关系（满足任一权限即可）
- 用户权限信息从 `request.user.permissions` 获取
- 权限信息应该在JWT Token的payload中，或在验证时从数据库查询
- 权限格式建议使用 `resource:action` 格式（如 `read:article`, `write:article`）

### 获取当前用户

使用 `@CurrentUser()` 装饰器获取当前登录用户信息：

```typescript
import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../common/guards';
import { CurrentUser } from '../common/decorators';
import { RequestWithUser } from '../common/types/request.type';

@Controller('users')
@UseGuards(JwtAuthGuard)
export class UserController {
  @Get('profile')
  getProfile(@CurrentUser() user: RequestWithUser['user']) {
    // 获取完整的用户信息
    return {
      id: user?.id || user?.sub,
      username: user?.username,
      email: user?.email,
      roles: user?.roles,
    };
  }

  @Get('my-id')
  getMyId(@CurrentUser('id') userId: string) {
    // 只获取用户ID
    return { id: userId };
  }

  @Get('my-email')
  getMyEmail(@CurrentUser('email') email: string) {
    // 只获取用户邮箱
    return { email };
  }
}
```

## 🔧 配置说明

### JWT 策略配置

JWT策略从以下位置提取Token：

1. **请求头**：`Authorization: Bearer <token>`

JWT密钥从环境变量读取：
- `JWT_SECRET` 或 `JWT_SECRET_KEY`

### 用户信息验证

在 `jwt.strategy.ts` 的 `validate` 方法中，你可以：

1. **直接使用JWT Payload**（当前实现）
   - 用户信息直接从Token中获取
   - 适合简单的应用场景

2. **从数据库验证用户**（推荐生产环境）
   ```typescript
   async validate(payload: JwtPayload): Promise<RequestWithUser['user']> {
     const user = await this.userService.findById(payload.sub);
     if (!user) {
       throw new UnauthorizedException('用户不存在');
     }
     // 可以附加更多信息，如角色、权限等
     return {
       ...user,
       roles: user.roles,
       permissions: user.permissions,
     };
   }
   ```

## 📝 完整示例

### 示例1：登录接口（公开）

```typescript
import { Controller, Post, Body } from '@nestjs/common';
import { Public } from '../common/decorators';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Public()
  @Post('login')
  async login(@Body() loginDto: LoginDto) {
    const user = await this.authService.validateUser(
      loginDto.username,
      loginDto.password,
    );
    
    if (!user) {
      throw BusinessException.unauthorized('用户名或密码错误');
    }

    // 生成JWT Token
    const token = await this.authService.generateToken(user);
    
    return {
      access_token: token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
      },
    };
  }
}
```

### 示例2：需要认证的接口

```typescript
import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../common/guards';
import { CurrentUser } from '../common/decorators';
import { RequestWithUser } from '../common/types/request.type';

@Controller('users')
@UseGuards(JwtAuthGuard)
export class UserController {
  @Get('profile')
  getProfile(@CurrentUser() user: RequestWithUser['user']) {
    return {
      id: user?.id || user?.sub,
      username: user?.username,
      email: user?.email,
    };
  }
}
```

### 示例3：需要角色的接口

```typescript
import { Controller, Delete, UseGuards } from '@nestjs/common';
import { JwtAuthGuard, RolesGuard } from '../common/guards';
import { Roles } from '../common/decorators';

@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AdminController {
  @Roles('admin')
  @Delete('users/:id')
  deleteUser(@Param('id') id: string) {
    // 只有admin角色可以删除用户
    return this.userService.delete(id);
  }
}
```

### 示例4：需要权限的接口

```typescript
import { Controller, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard, PermissionsGuard } from '../common/guards';
import { Permissions } from '../common/decorators';

@Controller('articles')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class ArticleController {
  @Permissions('write:article')
  @Post()
  createArticle(@Body() createDto: CreateArticleDto) {
    // 需要 write:article 权限
    return this.articleService.create(createDto);
  }
}
```

## ⚠️ 注意事项

### 1. 守卫执行顺序

守卫的执行顺序很重要：

```typescript
@UseGuards(JwtAuthGuard, RolesGuard, PermissionsGuard)
```

执行顺序：
1. `JwtAuthGuard` - 验证Token，设置 `request.user`
2. `RolesGuard` - 验证角色（依赖 `request.user`）
3. `PermissionsGuard` - 验证权限（依赖 `request.user`）

### 2. 角色和权限信息

角色和权限信息需要存储在以下位置之一：

1. **JWT Token Payload**（推荐）
   ```typescript
   // 生成Token时包含角色和权限
   const payload = {
     sub: user.id,
     username: user.username,
     roles: user.roles,        // ['admin', 'user']
     permissions: user.permissions, // ['read:article', 'write:article']
   };
   ```

2. **数据库查询**（更安全，但性能稍差）
   ```typescript
   // 在JwtStrategy的validate方法中查询
   async validate(payload: JwtPayload) {
     const user = await this.userService.findById(payload.sub);
     return {
       ...user,
       roles: user.roles,
       permissions: user.permissions,
     };
   }
   ```

### 3. Token 过期处理

Token过期时，守卫会抛出 `BusinessException.unauthorized('Token已过期，请重新登录')`。

前端应该：
1. 捕获401错误
2. 清除本地Token
3. 跳转到登录页面

### 4. 公开接口

使用 `@Public()` 装饰器标记的接口会跳过JWT认证守卫，即使全局注册了守卫。

### 5. 环境变量

确保在生产环境中设置强密码的 `JWT_SECRET`：

```env
JWT_SECRET=your-super-secret-key-at-least-32-characters-long
JWT_EXPIRES_IN=7d
```

## 🔍 错误处理

守卫会抛出以下异常：

1. **未授权异常** (`BusinessException.unauthorized`)
   - Token不存在
   - Token无效
   - Token过期
   - 用户不存在

2. **禁止访问异常** (`BusinessException.forbidden`)
   - 角色不足
   - 权限不足

这些异常会被全局异常过滤器捕获，返回统一的错误响应格式。

## 🧪 测试

### 测试Token生成

```typescript
import { JwtService } from '@nestjs/jwt';

const jwtService = new JwtService({
  secret: 'test-secret',
});

const token = jwtService.sign({
  sub: '123',
  username: 'testuser',
  roles: ['user'],
});
```

### 测试请求

```bash
# 使用Token访问需要认证的接口
curl -H "Authorization: Bearer <your-token>" http://localhost:3000/users/profile
```

## 📚 相关文档

- [NestJS Guards 官方文档](https://docs.nestjs.com/guards)
- [Passport JWT 策略](http://www.passportjs.org/packages/passport-jwt/)
- [装饰器模块文档](../decorators/README.md)
- [类型定义文档](../types/README.md)

