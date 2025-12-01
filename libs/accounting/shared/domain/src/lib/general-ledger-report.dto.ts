
import { IsDateString, IsNotEmpty, IsOptional, IsUUID, IsBoolean, IsArray, IsString } from 'class-validator';

export class GeneralLedgerReportDto {
  @IsUUID()
  @IsNotEmpty()
  ledgerId!: string;

  @IsDateString()
  @IsNotEmpty()
  startDate!: string;

  @IsDateString()
  @IsNotEmpty()
  endDate!: string;

  @IsArray()
  @IsUUID()
  @IsOptional()
  accountIds?: string[];

  @IsBoolean()
  @IsOptional()
  includeDrafts?: boolean = false;

  @IsString()
  @IsOptional()
  sortBy: 'date' | 'account' = 'date';
}