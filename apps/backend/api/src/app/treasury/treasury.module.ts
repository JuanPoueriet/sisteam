import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TreasuryService } from './treasury.service';
import { TreasuryController } from './treasury.controller';
import { BankTransfer } from './entities/bank-transfer.entity';
import { AccountingFeatureModule } from '@virteex/accounting/api/feature';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([BankTransfer]),
    AccountingFeatureModule,
    AuthModule,
  ],
  controllers: [TreasuryController],
  providers: [TreasuryService],
})
export class TreasuryModule {}