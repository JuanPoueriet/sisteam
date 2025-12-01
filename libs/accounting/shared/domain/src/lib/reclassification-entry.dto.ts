
import {
  IsDateString,
  IsNotEmpty,
  IsNumber,
  IsString,
  IsUUID,
  Min,
} from 'class-validator';

export class CreateReclassificationEntryDto {
  @IsUUID()
  @IsNotEmpty()
  ledgerId!: string;

  @IsDateString()
  @IsNotEmpty()
  date!: string;

  @IsString()
  @IsNotEmpty()

  @IsUUID()
  @IsNotEmpty()
  fromAccountId!: string;

  @IsUUID()
  @IsNotEmpty()
  toAccountId!: string;

  @IsNumber()
  @Min(0)
  amount!: number;

  @IsUUID()
  @IsNotEmpty()
  journalId!: string;
}
