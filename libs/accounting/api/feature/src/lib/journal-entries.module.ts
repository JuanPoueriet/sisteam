
import { Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JournalEntry } from '@virteex/accounting/api/domain';
import { JournalEntryLine } from '@virteex/accounting/api/domain';
import { RecurringJournalEntry } from '@virteex/accounting/api/domain';
import { JournalEntryTemplate } from '@virteex/accounting/api/domain';
import { JournalEntryAttachment } from '@virteex/accounting/api/domain';
import { Account } from '@virteex/accounting/api/domain';
import { AccountingPeriod } from '@virteex/accounting/api/domain';
import { Journal } from '@virteex/accounting/api/domain';
import { JournalEntriesService } from './journal-entries.service';
import { RecurringJournalEntriesService } from './recurring-journal-entries.service';
import { JournalEntryTemplatesService } from './journal-entry-templates.service';
import { JournalEntryImportService } from './journal-entry-import.service';
import { FileParserService } from './parsers/file-parser.service';
import { JournalsService } from './journals.service';
import { JournalEntriesController } from './journal-entries.controller';
import { RecurringJournalEntriesController } from './recurring-journal-entries.controller';
import { JournalEntryTemplatesController } from './journal-entry-templates.controller';
import { JournalsController } from './journals.controller';
import { AuthModule } from '../../../../../../apps/backend/api/src/app/auth/auth.module';
import { ChartOfAccountsModule } from '../chart-of-accounts/chart-of-accounts.module';
import { StorageModule } from '../storage/storage.module';
import { WebsocketsModule } from '@virteex/shared/api-websockets';
import { Ledger } from '@virteex/accounting/api/domain';
import { AdjustmentsService } from './adjustments.service';
import { AdjustmentsController } from './adjustments.controller';
import { AccountingModule } from '../accounting/accounting.module';
import { AccountPeriodLock } from '@virteex/accounting/api/domain';
import { WorkflowsModule } from '../workflows/workflows.module';
import { JournalEntryLineValuation } from '@virteex/accounting/api/domain';
import { DimensionRule } from '../dimensions/entities/dimension-rule.entity';
import { BullModule } from '@nestjs/bullmq';
import { RecurringEntriesProcessor } from './recurring-entries.processor';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      JournalEntry,
      JournalEntryLine,
      JournalEntryLineValuation,
      RecurringJournalEntry,
      JournalEntryTemplate,
      Account,
      JournalEntryAttachment,
      AccountingPeriod,
      Journal,
      Ledger,
      AccountPeriodLock,
      DimensionRule,
    ]),

    BullModule.registerQueue({
      name: 'recurring-entries-processor',
    }),
    forwardRef(() => AuthModule),
    forwardRef(() => ChartOfAccountsModule),
    StorageModule,
    WebsocketsModule,
    forwardRef(() => AccountingModule),
    forwardRef(() => WorkflowsModule),
  ],
  providers: [
    JournalEntriesService,
    RecurringJournalEntriesService,
    JournalEntryTemplatesService,
    JournalEntryImportService,
    FileParserService,
    JournalsService,
    AdjustmentsService,
    RecurringEntriesProcessor,
  ],
  controllers: [
    JournalEntriesController,
    RecurringJournalEntriesController,
    JournalEntryTemplatesController,
    JournalsController,
    AdjustmentsController,
  ],
  exports: [JournalEntriesService],
})
export class JournalEntriesModule {}