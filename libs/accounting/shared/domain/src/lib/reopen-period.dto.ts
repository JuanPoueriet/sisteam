
import { IsNotEmpty, IsString, IsUUID, MinLength } from 'class-validator';

export class ReopenPeriodDto {
  @IsUUID()
  @IsNotEmpty()
  periodId!: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(10)
  reason!: string;
}

export class ReopenFiscalYearDto {
  @IsUUID()
  @IsNotEmpty()
  fiscalYearId!: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(10)
  reason!: string;
}
