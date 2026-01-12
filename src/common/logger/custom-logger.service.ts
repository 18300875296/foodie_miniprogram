import { Injectable, LoggerService, Scope } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as winston from 'winston';
import DailyRotateFile from 'winston-daily-rotate-file';

/**
 * 自定义日志服务
 * 实现 NestJS LoggerService 接口，内部使用 Winston
 */
@Injectable({ scope: Scope.DEFAULT })
export class CustomLoggerService implements LoggerService {
  private readonly logger: winston.Logger;
  private context?: string;

  constructor(private readonly configService: ConfigService) {
    const logLevel = this.configService.get<string>('LOG_LEVEL', 'info');
    const nodeEnv = this.configService.get<string>('NODE_ENV', 'development');

    // 日志格式（JSON格式，用于文件输出）
    const logFormat = winston.format.combine(
      winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
      winston.format.errors({ stack: true }),
      winston.format.splat(),
      winston.format.metadata({
        fillExcept: ['message', 'level', 'timestamp'],
      }),
      winston.format.json(),
    );

    // 控制台格式（开发环境使用彩色输出）
    const consoleFormat = winston.format.combine(
      winston.format.colorize(),
      winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
      winston.format.printf((info) => {
        const timestamp: string = info.timestamp as string;
        const level: string = info.level;
        // eslint-disable-next-line @typescript-eslint/no-base-to-string
        const message: string = info.message ? String(info.message) : '';
        const context: string =
          info.context && typeof info.context === 'string'
            ? `[${info.context}]`
            : '';
        const stack: string = typeof info.stack === 'string' ? info.stack : '';
        return `${timestamp} [${level}]${context} ${message}${stack ? '\n' + stack : ''}`;
      }),
    );

    // 定义传输器（transports）
    const transports: winston.transport[] = [
      // 控制台输出
      new winston.transports.Console({
        format: nodeEnv === 'production' ? logFormat : consoleFormat,
        level: nodeEnv === 'production' ? 'info' : logLevel,
      }),
    ];

    // 生产环境添加文件输出
    if (nodeEnv === 'production') {
      // 错误日志文件
      transports.push(
        new DailyRotateFile({
          filename: 'logs/error-%DATE%.log',
          datePattern: 'YYYY-MM-DD',
          level: 'error',
          format: logFormat,
          maxSize: '20m',
          maxFiles: '14d', // 保留14天
          zippedArchive: true,
        }),
      );

      // 所有日志文件
      transports.push(
        new DailyRotateFile({
          filename: 'logs/combined-%DATE%.log',
          datePattern: 'YYYY-MM-DD',
          format: logFormat,
          maxSize: '20m',
          maxFiles: '30d', // 保留30天
          zippedArchive: true,
        }),
      );
    } else {
      // 开发环境也输出到文件（可选）
      transports.push(
        new DailyRotateFile({
          filename: 'logs/app-%DATE%.log',
          datePattern: 'YYYY-MM-DD',
          format: logFormat,
          maxSize: '20m',
          maxFiles: '7d', // 保留7天
        }),
      );
    }

    this.logger = winston.createLogger({
      level: logLevel,
      format: logFormat,
      defaultMeta: { service: 'learning-miniprogram' },
      transports,
      exceptionHandlers: [
        new DailyRotateFile({
          filename: 'logs/exceptions-%DATE%.log',
          datePattern: 'YYYY-MM-DD',
          format: logFormat,
          maxSize: '20m',
          maxFiles: '14d',
        }),
      ],
      rejectionHandlers: [
        new DailyRotateFile({
          filename: 'logs/rejections-%DATE%.log',
          datePattern: 'YYYY-MM-DD',
          format: logFormat,
          maxSize: '20m',
          maxFiles: '14d',
        }),
      ],
    });
  }

  /**
   * 设置日志上下文
   */
  setContext(context: string): void {
    this.context = context;
  }

  /**
   * 记录日志（info 级别）
   */
  log(message: unknown, context?: string): void {
    this.logger.info(String(message), { context: context || this.context });
  }

  /**
   * 记录错误日志
   */
  error(message: unknown, trace?: string, context?: string): void {
    this.logger.error(String(message), {
      trace,
      context: context || this.context,
    });
  }

  /**
   * 记录警告日志
   */
  warn(message: unknown, context?: string): void {
    this.logger.warn(String(message), { context: context || this.context });
  }

  /**
   * 记录调试日志
   */
  debug(message: unknown, context?: string): void {
    this.logger.debug(String(message), { context: context || this.context });
  }

  /**
   * 记录详细日志
   */
  verbose(message: unknown, context?: string): void {
    this.logger.verbose(String(message), { context: context || this.context });
  }
}
