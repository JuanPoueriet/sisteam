import { IsEnum, IsNotEmpty, IsString, MaxLength } from 'class-validator';
import { JournalType } from './journal-enums';

export class CreateJournalDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(10)
  code!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name!: string;

  @IsEnum(JournalType)
  @IsNotEmpty()
  type!: JournalType;
}

export class UpdateJournalDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name!: string;
}
