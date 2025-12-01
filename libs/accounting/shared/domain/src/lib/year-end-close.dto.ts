
import { IsNotEmpty, IsUUID } from 'class-validator';

export class YearEndCloseDto {
  @IsUUID()
  @IsNotEmpty()
  fiscalYearId!: string;

  @IsUUID()
  @IsNotEmpty()
  retainedEarningsAccountId!: string;
}
