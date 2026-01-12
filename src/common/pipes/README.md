# 管道模块使用文档

## 概述

管道模块提供了数据验证和转换功能，包括：

1. **全局验证管道** - 统一配置 ValidationPipe，自动验证 DTO
2. **文件验证管道** - 验证上传文件的大小、类型等
3. **类型转换管道** - 将字符串参数转换为数字、布尔值、枚举等
4. **自定义验证器** - 手机号、邮箱、URL、强密码等验证装饰器

## 目录结构

```
src/common/pipes/
├── validation.pipe.ts          # 全局验证管道配置
├── file-validation.pipe.ts      # 文件验证管道
├── parse-int.pipe.ts            # 整数解析管道
├── parse-float.pipe.ts          # 浮点数解析管道
├── parse-bool.pipe.ts           # 布尔值解析管道
├── parse-enum.pipe.ts           # 枚举解析管道
├── validators/                  # 自定义验证器
│   ├── is-phone.decorator.ts    # 手机号验证
│   ├── is-email.decorator.ts    # 邮箱验证
│   ├── is-url.decorator.ts      # URL 验证
│   ├── is-date-string.decorator.ts  # 日期字符串验证
│   ├── is-strong-password.decorator.ts  # 强密码验证
│   └── index.ts                 # 导出文件
├── index.ts                     # 导出文件
└── README.md                    # 本文档
```

## 一、全局验证管道

### 1.1 功能说明

全局验证管道 (`GlobalValidationPipe`) 提供了统一的数据验证配置：

- ✅ 自动转换数据类型（字符串数字转数字、字符串布尔转布尔等）
- ✅ 自动验证 DTO（使用 class-validator）
- ✅ 自定义验证错误消息格式（与异常过滤器格式一致）
- ✅ 白名单模式（只允许 DTO 中定义的字段）
- ✅ 支持嵌套对象验证

### 1.2 配置方式

在 `main.ts` 中注册全局验证管道：

```typescript
import { GlobalValidationPipe } from './common/pipes';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // 注册全局验证管道
  app.useGlobalPipes(
    new GlobalValidationPipe({
      whitelist: true,                    // 只允许 DTO 中定义的字段
      forbidNonWhitelisted: true,         // 禁止未定义的字段
      transform: true,                     // 自动转换类型
      enableImplicitConversion: true,     // 启用隐式类型转换
      skipMissingProperties: false,       // 不跳过缺失属性的验证
    }),
  );
  
  await app.listen(3000);
}
```

### 1.3 使用示例

创建 DTO 并使用验证装饰器：

```typescript
import { IsString, IsInt, IsOptional, Min, Max } from 'class-validator';
import { IsPhone } from '../common/pipes';

export class CreateUserDto {
  @IsString()
  username!: string;

  @IsPhone()
  phone!: string;

  @IsInt()
  @Min(1)
  @Max(120)
  age!: number;

  @IsOptional()
  @IsString()
  email?: string;
}
```

在控制器中使用：

```typescript
import { Controller, Post, Body } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';

@Controller('users')
export class UsersController {
  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    // createUserDto 已经自动验证和转换
    // 如果验证失败，会自动抛出 BadRequestException
    return this.usersService.create(createUserDto);
  }
}
```

### 1.4 验证错误响应格式

验证失败时，会返回统一的错误响应格式：

```json
{
  "success": false,
  "code": 400,
  "message": "数据验证失败: username: 用户名不能为空; phone: phone 必须是有效的手机号码",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "path": "请求体",
  "statusCode": 400,
  "details": [
    {
      "field": "username",
      "value": "",
      "constraints": {
        "isNotEmpty": "username should not be empty"
      }
    },
    {
      "field": "phone",
      "value": "123",
      "constraints": {
        "isPhone": "phone 必须是有效的手机号码"
      }
    }
  ]
}
```

## 二、文件验证管道

### 2.1 功能说明

文件验证管道 (`FileValidationPipe`) 用于验证上传的文件：

- ✅ 验证文件大小
- ✅ 验证文件类型（MIME 类型）
- ✅ 验证文件扩展名
- ✅ 支持必需/可选文件

### 2.2 使用示例

#### 单个文件上传

```typescript
import { Controller, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { FileValidationPipe } from '../common/pipes';

@Controller('upload')
export class UploadController {
  @Post('image')
  @UseInterceptors(FileInterceptor('file'))
  uploadImage(
    @UploadedFile(
      new FileValidationPipe({
        allowedMimeTypes: ['image/jpeg', 'image/png', 'image/gif'],
        allowedExtensions: ['jpg', 'jpeg', 'png', 'gif'],
        maxSize: 5 * 1024 * 1024, // 5MB
        required: true,
      }),
    )
    file: Express.Multer.File,
  ) {
    return {
      filename: file.filename,
      size: file.size,
      mimetype: file.mimetype,
    };
  }
}
```

#### 多个文件上传

```typescript
import { Controller, Post, UploadedFiles, UseInterceptors } from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { FileValidationPipe } from '../common/pipes';

@Controller('upload')
export class UploadController {
  @Post('images')
  @UseInterceptors(FilesInterceptor('files', 10)) // 最多10个文件
  uploadImages(
    @UploadedFiles(
      new FileValidationPipe({
        allowedMimeTypes: ['image/jpeg', 'image/png'],
        maxSize: 2 * 1024 * 1024, // 2MB
      }),
    )
    files: Express.Multer.File[],
  ) {
    return files.map((file) => ({
      filename: file.filename,
      size: file.size,
    }));
  }
}
```

### 2.3 配置选项

```typescript
interface FileValidationOptions {
  /** 允许的文件类型（MIME 类型数组） */
  allowedMimeTypes?: string[];
  /** 允许的文件扩展名（如 ['jpg', 'png', 'pdf']） */
  allowedExtensions?: string[];
  /** 最大文件大小（字节） */
  maxSize?: number;
  /** 是否必需 */
  required?: boolean;
}
```

## 三、类型转换管道

### 3.1 整数解析管道

将字符串参数转换为整数：

```typescript
import { Controller, Get, Param } from '@nestjs/common';
import { ParseIntPipe } from '../common/pipes';

@Controller('users')
export class UsersController {
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    // id 已经是 number 类型
    return this.usersService.findOne(id);
  }
}
```

### 3.2 浮点数解析管道

将字符串参数转换为浮点数：

```typescript
import { Controller, Get, Query } from '@nestjs/common';
import { ParseFloatPipe } from '../common/pipes';

@Controller('products')
export class ProductsController {
  @Get('search')
  findByPrice(@Query('price', ParseFloatPipe) price: number) {
    return this.productsService.findByPrice(price);
  }
}
```

### 3.3 布尔值解析管道

将字符串参数转换为布尔值：

```typescript
import { Controller, Get, Query } from '@nestjs/common';
import { ParseBoolPipe } from '../common/pipes';

@Controller('users')
export class UsersController {
  @Get()
  findAll(@Query('active', ParseBoolPipe) active: boolean) {
    // 支持的值：'true', 'false', '1', '0', 'yes', 'no', 'on', 'off'
    return this.usersService.findAll(active);
  }
}
```

### 3.4 枚举解析管道

将字符串参数转换为枚举值：

```typescript
import { Controller, Get, Param } from '@nestjs/common';
import { ParseEnumPipe } from '../common/pipes';

enum UserStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  PENDING = 'pending',
}

@Controller('users')
export class UsersController {
  @Get('status/:status')
  findByStatus(
    @Param('status', new ParseEnumPipe(UserStatus)) status: UserStatus,
  ) {
    return this.usersService.findByStatus(status);
  }
}
```

## 四、自定义验证器

### 4.1 手机号验证

验证中国手机号（11位，以1开头）：

```typescript
import { IsPhone } from '../common/pipes';

export class CreateUserDto {
  @IsPhone()
  phone!: string;
}
```

### 4.2 邮箱验证

验证邮箱地址（统一错误消息格式）：

```typescript
import { IsEmailCustom } from '../common/pipes';

export class CreateUserDto {
  @IsEmailCustom()
  email!: string;
}
```

注意：class-validator 已经提供了 `@IsEmail()` 装饰器，`@IsEmailCustom()` 主要用于统一错误消息格式。

### 4.3 URL 验证

验证 URL 地址（必须以 http:// 或 https:// 开头）：

```typescript
import { IsUrl } from '../common/pipes';

export class CreateLinkDto {
  @IsUrl()
  url!: string;
}
```

### 4.4 日期字符串验证

验证 ISO 8601 日期字符串：

```typescript
import { IsDateString } from '../common/pipes';

export class CreateEventDto {
  @IsDateString()
  startDate!: string; // 格式：2024-01-01T00:00:00.000Z
}
```

### 4.5 强密码验证

验证密码强度：

```typescript
import { IsStrongPassword } from '../common/pipes';

export class CreateUserDto {
  // 默认配置：至少8个字符，包含大写字母、小写字母、数字、特殊字符
  @IsStrongPassword()
  password!: string;

  // 自定义配置
  @IsStrongPassword({
    minLength: 12,
    requireUppercase: true,
    requireLowercase: true,
    requireNumbers: true,
    requireSpecialChars: false, // 不要求特殊字符
  })
  password2!: string;
}
```

配置选项：

```typescript
interface StrongPasswordOptions {
  /** 最小长度（默认：8） */
  minLength?: number;
  /** 是否要求包含大写字母（默认：true） */
  requireUppercase?: boolean;
  /** 是否要求包含小写字母（默认：true） */
  requireLowercase?: boolean;
  /** 是否要求包含数字（默认：true） */
  requireNumbers?: boolean;
  /** 是否要求包含特殊字符（默认：true） */
  requireSpecialChars?: boolean;
}
```

## 五、完整示例

### 5.1 用户注册 DTO

```typescript
import {
  IsString,
  MinLength,
  MaxLength,
  IsOptional,
} from 'class-validator';
import {
  IsPhone,
  IsEmailCustom,
  IsStrongPassword,
} from '../common/pipes';

export class RegisterDto {
  @IsString()
  @MinLength(3)
  @MaxLength(20)
  username!: string;

  @IsStrongPassword()
  password!: string;

  @IsPhone()
  phone!: string;

  @IsOptional()
  @IsEmailCustom()
  email?: string;
}
```

### 5.2 文件上传控制器

```typescript
import {
  Controller,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { FileValidationPipe } from '../common/pipes';

@Controller('upload')
export class UploadController {
  @Post('avatar')
  @UseInterceptors(FileInterceptor('file'))
  uploadAvatar(
    @UploadedFile(
      new FileValidationPipe({
        allowedMimeTypes: ['image/jpeg', 'image/png'],
        allowedExtensions: ['jpg', 'jpeg', 'png'],
        maxSize: 2 * 1024 * 1024, // 2MB
        required: true,
      }),
    )
    file: Express.Multer.File,
  ) {
    return {
      success: true,
      data: {
        filename: file.filename,
        size: file.size,
        mimetype: file.mimetype,
      },
    };
  }
}
```

### 5.3 查询参数解析

```typescript
import { Controller, Get, Query } from '@nestjs/common';
import { ParseIntPipe, ParseBoolPipe } from '../common/pipes';

@Controller('articles')
export class ArticlesController {
  @Get()
  findAll(
    @Query('page', ParseIntPipe) page: number,
    @Query('limit', ParseIntPipe) limit: number,
    @Query('published', ParseBoolPipe) published: boolean,
  ) {
    return this.articlesService.findAll({
      page,
      limit,
      published,
    });
  }
}
```

## 六、最佳实践

### 6.1 DTO 验证

1. **使用明确的验证装饰器**：为每个字段添加合适的验证装饰器
2. **使用自定义验证器**：对于特殊格式（手机号、邮箱等），使用自定义验证器
3. **提供清晰的错误消息**：使用 `message` 选项提供友好的错误消息

```typescript
import { IsString, MinLength } from 'class-validator';

export class CreateUserDto {
  @IsString({ message: '用户名必须是字符串' })
  @MinLength(3, { message: '用户名至少需要3个字符' })
  username!: string;
}
```

### 6.2 文件上传

1. **限制文件大小**：根据业务需求设置合理的文件大小限制
2. **限制文件类型**：只允许安全的文件类型
3. **验证文件扩展名**：同时验证 MIME 类型和文件扩展名

### 6.3 参数解析

1. **使用类型转换管道**：对于路径参数和查询参数，使用类型转换管道
2. **提供默认值**：对于可选参数，使用 `@Query('param', defaultValue)` 提供默认值

```typescript
@Get()
findAll(
  @Query('page', new ParseIntPipe()) page: number = 1,
  @Query('limit', new ParseIntPipe()) limit: number = 10,
) {
  return this.service.findAll({ page, limit });
}
```

## 七、常见问题

### 7.1 验证不生效

**问题**：DTO 验证不生效，无效数据仍然通过

**解决方案**：
1. 确保在 `main.ts` 中注册了全局验证管道
2. 确保 DTO 类使用了 `class-validator` 装饰器
3. 确保 DTO 类被正确导入和使用

### 7.2 类型转换失败

**问题**：字符串参数无法转换为数字

**解决方案**：
1. 使用 `ParseIntPipe` 或 `ParseFloatPipe` 进行显式转换
2. 确保全局验证管道启用了 `transform` 和 `enableImplicitConversion`

### 7.3 文件验证错误

**问题**：文件验证失败，但错误消息不清晰

**解决方案**：
1. 检查 `FileValidationPipe` 的配置选项
2. 确保文件大小、类型、扩展名都符合要求
3. 查看错误响应的 `details` 字段获取详细信息

## 八、总结

管道模块提供了完整的数据验证和转换功能：

- ✅ **全局验证管道**：统一配置，自动验证所有 DTO
- ✅ **文件验证管道**：验证上传文件的大小、类型等
- ✅ **类型转换管道**：将字符串参数转换为数字、布尔值、枚举等
- ✅ **自定义验证器**：手机号、邮箱、URL、强密码等验证装饰器

通过使用管道模块，可以：

1. **提高代码质量**：统一的数据验证规则
2. **减少重复代码**：全局配置，无需在每个控制器中重复配置
3. **改善开发体验**：清晰的错误消息，便于调试
4. **增强安全性**：文件类型验证，防止恶意文件上传

## 九、相关文档

- [NestJS 管道文档](https://docs.nestjs.com/pipes)
- [class-validator 文档](https://github.com/typestack/class-validator)
- [class-transformer 文档](https://github.com/typestack/class-transformer)
- [异常过滤器文档](../filters/README.md)

