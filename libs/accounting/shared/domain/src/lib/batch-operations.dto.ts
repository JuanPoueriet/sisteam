
import { IsArray, IsNotEmpty, IsUUID } from 'class-validator';

export class BatchDeactivateAccountsDto {
  @IsArray()
  @IsUUID()
  @IsNotEmpty()
  accountIds: string[];
}