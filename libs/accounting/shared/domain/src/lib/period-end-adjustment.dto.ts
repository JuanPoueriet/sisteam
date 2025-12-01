import { Type } from 'class-transformer';
import { IsDateString, IsEnum, IsNotEmpty, IsString, ValidateNested } from 'class-validator';
import { CreateJournalEntryLineDto } from './create-journal-entry.dto';

export enum AdjustmentType {
  ACCRUAL = 'ACCRUAL',
  DEFERRAL = 'DEFERRAL',
  DEPRECIATION = 'DEPRECIATION',
  BAD_DEBT = 'BAD_DEBT',
  INVENTORY = 'INVENTORY',
  TAX = 'TAX',
  OTHER = 'OTHER',
}

export class CreatePeriodEndAdjustmentDto {
  @IsDateString()
  @IsNotEmpty()
  date!: string;

  @IsString()
  @IsNotEmpty()
  description!: string;

  @IsEnum(AdjustmentType)
  @IsNotEmpty()
  adjustmentType!: AdjustmentType;

  @ValidateNested({ each: true })
  @Type(() => CreateJournalEntryLineDto)
  lines!: CreateJournalEntryLineDto[];
}
