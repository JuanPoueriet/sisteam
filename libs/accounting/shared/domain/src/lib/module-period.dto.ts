import { IsEnum, IsNotEmpty, IsUUID } from 'class-validator';
import { ModuleSlug } from './period-enums';

export class CloseModulePeriodDto {
  @IsUUID() @IsNotEmpty() periodId!: string;
  @IsEnum(ModuleSlug) @IsNotEmpty() module!: ModuleSlug;
}

export class ReopenModulePeriodDto {
  @IsUUID() @IsNotEmpty() periodId!: string;
  @IsEnum(ModuleSlug) @IsNotEmpty() module!: ModuleSlug;
}
