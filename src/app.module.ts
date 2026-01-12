import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ScheduleModule } from '@nestjs/schedule';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { OssModule } from './modules/oss/oss.module';
import { CrawlerModule } from './modules/crawler/crawler.module';
import { TranslationModule } from './modules/translation/translation.module';
import { ArticleModule } from './modules/article/article.module';
import { ExamModule } from './modules/exam/exam.module';
import { ArticleMatchingModule } from './modules/article-matching/article-matching.module';
import { LoggerModule } from './common/logger/logger.module';
import databaseConfig from './config/database.config';
import ossConfig from './config/oss.config';
import aiConfig from './config/ai.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [databaseConfig, ossConfig, aiConfig],
    }),
    ScheduleModule.forRoot(),
    LoggerModule,
    PrismaModule,
    OssModule,
    CrawlerModule,
    TranslationModule,
    ArticleModule,
    ExamModule,
    ArticleMatchingModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
