import { PartialType } from '@nestjs/swagger';
import { CreateDietRecordDto } from './create-diet-record.dto';

export class UpdateDietRecordDto extends PartialType(CreateDietRecordDto) {}
