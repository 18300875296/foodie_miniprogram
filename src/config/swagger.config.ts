import { INestApplication } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

// 尝试导入 Swagger 模块（可选依赖）
let SwaggerModule: any = null; // NOSONAR
let DocumentBuilder: any = null; // NOSONAR
let hasSwagger = false;

try {
  // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
  const swagger = require('@nestjs/swagger');
  // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
  SwaggerModule = swagger.SwaggerModule;
  // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
  DocumentBuilder = swagger.DocumentBuilder;
  hasSwagger = true;
} catch {
  // Swagger 未安装，静默失败
}

/**
 * Swagger 配置选项
 */
export interface SwaggerConfig {
  /**
   * 是否启用 Swagger
   */
  enabled: boolean;

  /**
   * Swagger UI 路径
   */
  path: string;

  /**
   * API 标题
   */
  title: string;

  /**
   * API 描述
   */
  description: string;

  /**
   * API 版本
   */
  version: string;

  /**
   * API 标签
   */
  tags?: string[];

  /**
   * 服务器地址
   */
  servers?: Array<{
    url: string;
    description?: string;
  }>;
}

/**
 * 获取 Swagger 配置
 */
export function getSwaggerConfig(configService: ConfigService): SwaggerConfig {
  return {
    enabled: configService.get<string>('SWAGGER_ENABLED', 'true') === 'true',
    path: configService.get<string>('SWAGGER_PATH', 'api'),
    title: configService.get<string>(
      'SWAGGER_TITLE',
      'Learning MiniProgram API',
    ),
    description: configService.get<string>(
      'SWAGGER_DESCRIPTION',
      '学习小程序 API 文档',
    ),
    version: configService.get<string>('SWAGGER_VERSION', '1.0'),
    tags: configService
      .get<string>('SWAGGER_TAGS', '')
      .split(',')
      .filter((tag) => tag.trim().length > 0),
    servers: [
      {
        url: configService.get<string>(
          'SWAGGER_SERVER_URL',
          'http://localhost:8090',
        ),
        description: '开发服务器',
      },
    ],
  };
}

/**
 * 初始化 Swagger
 * 如果 @nestjs/swagger 未安装，此函数不会报错
 */
export function setupSwagger(app: INestApplication): void {
  // 如果 Swagger 未安装，直接返回
  if (!hasSwagger || !SwaggerModule || !DocumentBuilder) {
    return;
  }

  const configService = app.get<ConfigService>(ConfigService);
  const swaggerConfig = getSwaggerConfig(configService);

  // 如果 Swagger 未启用，直接返回
  if (!swaggerConfig.enabled) {
    return;
  }

  try {
    // 构建 Swagger 文档配置
    // eslint-disable-next-line @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-assignment
    const config = new DocumentBuilder()
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      .setTitle(swaggerConfig.title)
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      .setDescription(swaggerConfig.description)
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      .setVersion(swaggerConfig.version);

    // 添加标签
    if (swaggerConfig.tags && swaggerConfig.tags.length > 0) {
      swaggerConfig.tags.forEach((tag) => {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
        config.addTag(tag);
      });
    }

    // 添加服务器
    if (swaggerConfig.servers && swaggerConfig.servers.length > 0) {
      swaggerConfig.servers.forEach((server) => {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
        config.addServer(server.url, server.description);
      });
    }

    // 添加 Bearer Token 认证（如果需要）
    // eslint-disable-next-line @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
    config.addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'JWT',
        description: '输入 JWT Token',
        in: 'header',
      },
      'JWT-auth', // 这是安全定义的名称，可以在控制器中使用 @ApiBearerAuth('JWT-auth')
    );

    // 创建文档工厂函数

    const documentFactory = (): unknown =>
      // eslint-disable-next-line @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
      SwaggerModule.createDocument(app, config);

    // 设置 Swagger UI
    // eslint-disable-next-line @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
    SwaggerModule.setup(swaggerConfig.path, app, documentFactory, {
      swaggerOptions: {
        persistAuthorization: true, // 持久化授权信息
        tagsSorter: 'alpha', // 标签排序
        operationsSorter: 'alpha', // 操作排序
      },
      customSiteTitle: swaggerConfig.title,
      jsonDocumentUrl: `${swaggerConfig.path}-json`,
      yamlDocumentUrl: `${swaggerConfig.path}-yaml`,
    });
  } catch {
    // Swagger 初始化失败，静默失败
    // 这是预期的行为，因为 Swagger 是可选的依赖
  }
}
