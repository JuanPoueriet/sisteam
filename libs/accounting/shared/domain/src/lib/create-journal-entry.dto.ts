

import { Type } from 'class-transformer';
import {
  IsDateString,
  IsNotEmpty,
  IsString,
  IsArray,
  ValidateNested,
  IsUUID,
  IsNumber,
  Min,
  IsOptional,
  Length,
  IsEnum,
  IsObject,
  IsDefined,
} from 'class-validator';
import { JournalEntryType } from './journal-enums';

class LineValuationDto {
  @IsUUID()
  @IsNotEmpty()
  ledgerId!: string;

  @IsNumber()
  @IsDefined()
  @Min(0)
  debit!: number;

  @IsNumber()
  @IsDefined()
  @Min(0)
  credit!: number;
}


export class CreateJournalEntryLineDto {
  @IsUUID()
  @IsNotEmpty()
  accountId!: string;

  @IsNumber()
  @IsDefined()
  @Min(0)
  debit!: number;

  @IsNumber()
  @IsDefined()
  @Min(0)
  credit!: number;

  @IsString()
  @IsOptional()
  description?: string;

  @IsObject()
  @IsOptional()
  dimensions?: Record<string, string>;

  @IsArray()
  @ValidateNested()
  @Type(() => LineValuationDto)
  @IsOptional()
  valuations?: LineValuationDto[];
}

export class CreateJournalEntryDto {
  @IsDateString()
  @IsNotEmpty()
  date!: string;

  @IsString()
  @IsNotEmpty()

  @IsString()
  @IsOptional()
  @Length(3)
  currencyCode?: string;

  @IsNumber()
  @IsOptional()
  @Min(0)
  exchangeRate?: number;

  @IsArray()
  @ValidateNested()
  @Type(() => CreateJournalEntryLineDto)
  lines: CreateJournalEntryLineDto[];

  @IsUUID()
  @IsNotEmpty()
  journalId!: string;

  @IsEnum(JournalEntryType)
  @IsOptional()
  entryType?: JournalEntryType;
}
