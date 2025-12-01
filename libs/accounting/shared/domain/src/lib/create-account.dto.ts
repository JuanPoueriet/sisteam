
import {
  IsString,
  IsNotEmpty,
  MaxLength,
  IsOptional,
  IsEnum,
  IsUUID,
  IsBoolean,
  ValidateNested,
  IsObject,
  IsArray,
  ArrayMinSize,
  IsDateString,
} from 'class-validator';
import { Type } from 'class-transformer';
import {
  AccountType,
  AccountCategory,
  AccountNature,
  CashFlowCategory,
  RequiredDimension,
  HierarchyType,
} from './account-enums';

class StatementMappingDto {
  @IsString() @IsOptional() balanceSheetCategory?: string;
  @IsString() @IsOptional() incomeStatementCategory?: string;
  @IsEnum(CashFlowCategory) @IsOptional() cashFlowCategory?: CashFlowCategory;
}

class RulesDto {
  @IsBoolean() @IsOptional() requiresReconciliation?: boolean;
  @IsBoolean() @IsOptional() isCashOrBank?: boolean;
  @IsBoolean() @IsOptional() allowsIntercompany?: boolean;
  @IsBoolean() @IsOptional() isFxRevaluation?: boolean;
  @IsEnum(RequiredDimension)
  @IsOptional()
  requiredDimensions?: RequiredDimension[];
}

export class CreateAccountDto {
  @IsArray()
  @IsString()
  @ArrayMinSize(1)
  segments: string[];

  @IsString() @IsNotEmpty() @MaxLength(255) name!: string;
  @IsString() @IsOptional() description?: string;
  @IsEnum(AccountType) @IsNotEmpty() type: AccountType;
  @IsEnum(AccountCategory) @IsNotEmpty() category: AccountCategory;
  @IsEnum(AccountNature) @IsNotEmpty() nature: AccountNature;
  @IsUUID() parentId?: string | null;
  @IsBoolean() @IsOptional() isActive?: boolean = true;
  @IsBoolean() @IsOptional() isPostable?: boolean = false;


  @IsBoolean() @IsOptional() isSystemAccount?: boolean = false;
  @IsBoolean() @IsOptional() isMultiCurrency?: boolean = false;


  @IsDateString() effectiveFrom?: string;
  @IsDateString() effectiveTo?: string;

  @IsOptional()
  @ValidateNested()
  @Type(() => StatementMappingDto)
  statementMapping?: StatementMappingDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => RulesDto)
  rules?: RulesDto;
}