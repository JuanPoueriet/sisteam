
import { IsUUID, IsNotEmpty, IsObject, ValidateNested, IsString, IsOptional, Length } from 'class-validator';
import { Type } from 'class-transformer';

export class CsvParsingOptionsDto {
  @IsString()
  @Length(3)
  @IsOptional()
  delimiter?: string;

  @IsString()
  @Length(3)
  @IsOptional()
  quoteChar?: string;
}


class ValidatedImportRowDto {
  lineNumber!: number;

  isValid!: boolean;

  errorMessage?: string;

  data: Record<string, any>;
}



export class PreviewedJournalEntryDto {
  entryId!: string;

  isBalanced!: boolean;

  totalDebit!: number;

  totalCredit!: number;

  rows: ValidatedImportRowDto[];
}


export class PreviewImportResponseDto {
  batchId!: string;

  totalEntries!: number;

  validEntriesCount!: number;

  invalidEntriesCount!: number;

  previews: PreviewedJournalEntryDto[];
}



class ColumnMappingDto {
    @IsString()
    @IsNotEmpty()
    entryId!: string;

    @IsString()
    @IsNotEmpty()
    date!: string;

    @IsString()
    @IsNotEmpty()

    @IsString()
    @IsNotEmpty()
    accountCode!: string;

    @IsString()
    @IsNotEmpty()
    debit!: string;

    @IsString()
    @IsNotEmpty()
    credit!: string;

    @IsString()
    @IsOptional()
    lineDescription?: string;
}

export class PreviewImportRequestDto {
    @IsObject()
    @ValidateNested()
    @Type(() => ColumnMappingDto)
    columnMapping: ColumnMappingDto;
}



export class ConfirmImportDto {
  @IsUUID()
  @IsNotEmpty()
  batchId!: string;
}