
import { IsDateString, IsNotEmpty, IsOptional, IsUUID, IsArray } from 'class-validator';

export class JournalReportDto {
  @IsDateString()
  @IsNotEmpty()
  startDate!: string;

  @IsDateString()
  @IsNotEmpty()
  endDate!: string;

  @IsArray()
  @IsUUID()
  @IsOptional()
  journalIds?: string[];
}