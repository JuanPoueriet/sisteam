import { Type } from 'class-transformer';
import { IsArray, IsNotEmpty, IsNumber, IsOptional, IsUUID, ValidateNested } from 'class-validator';

export class MappingRuleConditionDto {
  @IsNotEmpty() field!: string;
  @IsNotEmpty() operator!: string;
  @IsNotEmpty() value!: string;
}

export class MappingRuleItemDto {
  @IsNumber() priority!: number;
  @IsUUID() targetLedgerId!: string;
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => MappingRuleConditionDto)
  conditions!: MappingRuleConditionDto[];
}

export class CreateOrUpdateLedgerMapDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => MappingRuleItemDto)
  mappings!: MappingRuleItemDto[];
}
