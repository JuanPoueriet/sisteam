import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import {
  Account,
  AccountBalance,
  AccountHierarchyVersion,
  AccountHistory,
  AccountPeriodLock,
  AccountSegment,
  AccountSegmentDefinition,
  AccountingPeriod,
  FiscalYear,
  InflationIndex,
  Journal,
  JournalEntry,
  JournalEntryAttachment,
  JournalEntryLine,
  JournalEntryLineValuation,
  JournalEntryTemplate,
  Ledger,
  LedgerMappingRule,
  LedgerMappingRuleCondition,
  RecurringJournalEntry
} from '@virteex/accounting/api/domain';

import { AccountingController } from './accounting.controller';
import { AccountHistoryController } from './account-history.controller';
import { AccountSegmentsController } from './account-segments.controller';
import { AdjustmentsController } from './adjustments.controller';
import { ChartOfAccountsController } from './chart-of-accounts.controller';
import { InflationAdjustmentController } from './inflation-adjustment.controller';
import { JournalEntriesController } from './journal-entries.controller';
import { JournalEntryTemplatesController } from './journal-entry-templates.controller';
import { JournalsController } from './journals.controller';
import { LedgerMappingController } from './ledger-mapping.controller';
import { LedgersController } from './ledgers.controller';
import { RecurringJournalEntriesController } from './recurring-journal-entries.controller';
import { YearEndCloseController } from './year-end-close.controller';
import { CoaImportController } from './coa-import.controller';

import { AccountJobsProcessor } from './account-jobs.processor';
import { AccountSegmentsService } from './account-segments.service';
import { BalanceUpdateProcessor } from './balance-update.processor';
import { BalanceUpdateService } from './balance-update.service';
import { ChartOfAccountsService } from './chart-of-accounts.service';
import { ClosingAutomationService } from './closing-automation.service';
import { ClosingChecklistService } from './closing-checklist.service';
import { FiscalYearArchivingService } from './fiscal-year-archiving.service';
import { InflationAdjustmentService } from './inflation-adjustment.service';
import { JournalEntriesService } from './journal-entries.service';
import { JournalEntryImportService } from './journal-entry-import.service';
import { JournalEntryTemplatesService } from './journal-entry-templates.service';
import { JournalsService } from './journals.service';
import { LedgerMappingService } from './ledger-mapping.service';
import { LedgersService } from './ledgers.service';
import { PeriodClosingService } from './period-closing.service';
import { RecurringEntriesProcessor } from './recurring-entries.processor';
import { RecurringJournalEntriesService } from './recurring-journal-entries.service';
import { YearEndCloseService } from './year-end-close.service';
import { AutoReversalService } from './auto-reversal.service';
import { CoaImportService } from './coa-import.service';
import { FileParserService } from './parsers/file-parser.service';

import { WebsocketsModule } from '@virteex/shared/api-websockets';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Account,
      AccountBalance,
      AccountHierarchyVersion,
      AccountHistory,
      AccountPeriodLock,
      AccountSegment,
      AccountSegmentDefinition,
      AccountingPeriod,
      FiscalYear,
      InflationIndex,
      Journal,
      JournalEntry,
      JournalEntryAttachment,
      JournalEntryLine,
      JournalEntryLineValuation,
      JournalEntryTemplate,
      Ledger,
      LedgerMappingRule,
      LedgerMappingRuleCondition,
      RecurringJournalEntry
    ]),
    WebsocketsModule,
  ],
  controllers: [
    AccountingController,
    AccountHistoryController,
    AccountSegmentsController,
    AdjustmentsController,
    ChartOfAccountsController,
    InflationAdjustmentController,
    JournalEntriesController,
    JournalEntryTemplatesController,
    JournalsController,
    LedgerMappingController,
    LedgersController,
    RecurringJournalEntriesController,
    YearEndCloseController,
    CoaImportController,
  ],
  providers: [
    AccountJobsProcessor,
    AccountSegmentsService,
    BalanceUpdateProcessor,
    BalanceUpdateService,
    ChartOfAccountsService,
    ClosingAutomationService,
    ClosingChecklistService,
    FiscalYearArchivingService,
    InflationAdjustmentService,
    JournalEntriesService,
    JournalEntryImportService,
    JournalEntryTemplatesService,
    JournalsService,
    LedgerMappingService,
    LedgersService,
    PeriodClosingService,
    RecurringEntriesProcessor,
    RecurringJournalEntriesService,
    YearEndCloseService,
    AutoReversalService,
    CoaImportService,
    FileParserService,
  ],
  exports: [
    AccountingController,
    ChartOfAccountsService,
    JournalEntriesService,
  ],
})
export class AccountingFeatureModule {}
