import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { CustomLoggerService } from './common/logger/custom-logger.service';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter';
import { ConfigService } from '@nestjs/config';
import { TransformInterceptor } from './common/interceptors/transform.interceptor';
import { LoggingInterceptor } from './common/interceptors/logging.interceptor';
import { GlobalValidationPipe } from './common/pipes';
import { setupSwagger } from './config/swagger.config';
import { RequestIdMiddleware } from './common/middleware/request-id.middleware';
import { RequestSignatureMiddleware } from './common/middleware/request-signature.middleware';
import { ThrottleGuard } from './common/guards/throttle.guard';
import { Reflector } from '@nestjs/core';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    bufferLogs: true,
  });

  // 使用自定义日志服务
  const logger = app.get<CustomLoggerService>(CustomLoggerService);
  const configService = app.get<ConfigService>(ConfigService);
  logger.setContext('Bootstrap');
  app.useLogger(logger);

  // 注册全局中间件（按顺序执行）
  // 1. 请求ID中间件 - 为每个请求生成唯一ID
  app.use(new RequestIdMiddleware().use.bind(new RequestIdMiddleware()));

  // 2. 请求签名验证中间件 - 防止请求伪造（可选，通过环境变量控制）
  const requestSignatureMiddleware = new RequestSignatureMiddleware(
    configService,
  );
  app.use(requestSignatureMiddleware.use.bind(requestSignatureMiddleware));

  // 注册全局异常过滤器
  app.useGlobalFilters(new AllExceptionsFilter(logger, configService));

  // 注册全局验证管道
  app.useGlobalPipes(
    new GlobalValidationPipe({
      whitelist: true, // 只允许 DTO 中定义的字段
      forbidNonWhitelisted: true, // 禁止未定义的字段
      transform: true, // 自动转换类型
      enableImplicitConversion: true, // 启用隐式类型转换
      skipMissingProperties: false, // 不跳过缺失属性的验证
    }),
  );

  // 注册全局拦截器
  // 注意：拦截器的执行顺序是从下到上，所以先注册的拦截器后执行
  // 日志拦截器应该先执行（记录请求），响应拦截器后执行（包装响应）
  app.useGlobalInterceptors(
    new LoggingInterceptor(logger),
    new TransformInterceptor(),
  );

  // 注册全局守卫
  // 限流守卫 - 防止请求过于频繁（支持IP和用户ID两种方式）
  const reflector = app.get(Reflector);
  app.useGlobalGuards(new ThrottleGuard(reflector, configService));

  // 初始化 Swagger（如果已安装 @nestjs/swagger）
  setupSwagger(app);

  const port = process.env.PORT ?? 8090;
  await app.listen(port);

  logger.log(`Application is running on: http://localhost:${port}`);

  // 如果 Swagger 已启用，输出 Swagger UI 地址
  const swaggerEnabled =
    configService.get<string>('SWAGGER_ENABLED', 'true') === 'true';
  const swaggerPath = configService.get<string>('SWAGGER_PATH', 'api');
  if (swaggerEnabled) {
    logger.log(
      `Swagger UI is available at: http://localhost:${port}/${swaggerPath}`,
    );
  }
}
void bootstrap();
