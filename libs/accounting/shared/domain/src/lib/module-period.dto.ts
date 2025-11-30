
import { IsEnum, IsNotEmpty, IsUUID } from 'class-validator';
import { ModuleSlug } from './period-enums';

export class ModulePeriodDto {
  @IsUUID()
  @IsNotEmpty()
  periodId: string;

  @IsEnum(ModuleSlug)
  @IsNotEmpty()
  module: ModuleSlug;
}