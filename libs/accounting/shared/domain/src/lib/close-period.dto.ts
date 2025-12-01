
import { IsNotEmpty, IsUUID } from 'class-validator';

export class ClosePeriodDto {
  @IsUUID()
  @IsNotEmpty()
  periodId!: string;
}