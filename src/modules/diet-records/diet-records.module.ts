import { Module } from '@nestjs/common';
import { DietRecordsController } from './diet-records.controller';
import { DietRecordsService } from './diet-records.service';
import { PrismaModule } from '@/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [DietRecordsController],
  providers: [DietRecordsService],
  exports: [DietRecordsService],
})
export class DietRecordsModule {}
