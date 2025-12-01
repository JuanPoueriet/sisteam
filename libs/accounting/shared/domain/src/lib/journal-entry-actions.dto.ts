import { IsDateString, IsNotEmpty, IsString } from 'class-validator';
import { CreateJournalEntryDto } from './create-journal-entry.dto';

export class UpdateJournalEntryDto extends CreateJournalEntryDto {
  @IsString()
  @IsNotEmpty()
  modificationReason!: string;
}

export class ReverseJournalEntryDto {
  @IsDateString()
  @IsNotEmpty()
  reversalDate!: string;

  @IsString()
  @IsNotEmpty()
  reason!: string;
}
