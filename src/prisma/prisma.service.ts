import {
  Injectable,
  OnModuleInit,
  OnModuleDestroy,
  Logger,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaClient } from '@prisma/client';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  private readonly logger = new Logger(PrismaService.name);

  constructor(private configService: ConfigService) {
    const databaseUrl = configService.get<string>('database.url') as string;

    // 创建MariaDB适配器，使用连接池配置
    const adapter = new PrismaMariaDb(databaseUrl, {
      pool: {
        connectionLimit: 20, // 最大连接数
        acquireTimeout: 30000, // 获取连接超时（毫秒）
        idleTimeout: 60000, // 空闲连接超时（毫秒）
        queueLimit: 0, // 队列限制（0表示无限制）
      },
    } as any); // 使用 as any 来避免类型检查问题

    super({
      adapter,
      log: [
        { level: 'warn', emit: 'event' },
        { level: 'error', emit: 'event' },
      ],
    });

    // 监听警告和错误
    this.$on('warn' as never, (e: any) => {
      this.logger.warn(`Prisma Warning: ${e.message}`);
    });

    this.$on('error' as never, (e: any) => {
      this.logger.error(`Prisma Error: ${e.message}`);
    });

    this.logger.log(
      'Prisma service initialized with connection pool (limit: 20, timeout: 30s)',
    );
  }

  async onModuleInit() {
    await this.$connect();
    this.logger.log(
      'Database connected with enhanced connection pool (limit: 20, timeout: 30s)',
    );
  }

  async onModuleDestroy() {
    await this.$disconnect();
    this.logger.log('Database disconnected');
  }
}
