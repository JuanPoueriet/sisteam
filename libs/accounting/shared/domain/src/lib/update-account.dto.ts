
import { PartialType } from './shim-mapped-types';
import { CreateAccountDto } from './create-account.dto';
import { IsString, IsNotEmpty } from 'class-validator';

export class UpdateAccountDto extends PartialType(CreateAccountDto) {
  @IsString()
  @IsNotEmpty()
  reasonForChange!: string;
}
