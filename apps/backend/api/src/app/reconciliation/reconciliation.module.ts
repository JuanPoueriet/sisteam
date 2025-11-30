
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReconciliationController } from './reconciliation.controller';
import { ReconciliationService } from './reconciliation.service';
import { BankStatement } from './entities/bank-statement.entity';
import { BankTransaction } from './entities/bank-transaction.entity';
import { CsvParserService } from './parsers/csv-parser.service';
import { Account } from '@virteex/accounting/api/domain';
import { AuthModule } from '../auth/auth.module';
import { JournalEntryLine } from '@virteex/accounting/api/domain';
import { ReconciliationRule } from './entities/reconciliation-rule.entity';

import { AccountingFeatureModule } from '@virteex/accounting/api/feature';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      BankStatement,
      BankTransaction,
      Account,
      JournalEntryLine,
      ReconciliationRule,
    ]),
    AuthModule,
    AccountingFeatureModule,
  ],
  controllers: [ReconciliationController],
  providers: [ReconciliationService, CsvParserService],
})
export class ReconciliationModule {}