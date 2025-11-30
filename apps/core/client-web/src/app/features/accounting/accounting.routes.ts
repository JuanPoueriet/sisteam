import { Routes } from '@angular/router';
import { AccountingLayout } from '@virteex/accounting/client/feature-chart-of-accounts';

export const ACCOUNTING_ROUTES: Routes = [
  {
    path: '',
    component: AccountingLayout,
    children: [
      {
        path: 'chart-of-accounts',
        title: 'Chart of Accounts',
        loadComponent: () =>
          import('@virteex/accounting/client/feature-chart-of-accounts').then(
            (m) => m.ChartOfAccountsPage
          ),
      },
      {
        path: 'ledgers',
        loadComponent: () =>
          import('@virteex/accounting/client/feature-reporting').then(
            (m) => m.LedgerListPage
          ),
        title: 'Libros Contables',
      },
      {
        path: 'journals',
        title: 'Journals',
        loadComponent: () =>
          import('@virteex/accounting/client/feature-journal-entries').then(
            (m) => m.JournalListPage
          ),
      },
      {
        path: 'journals/new',
        title: 'New Journal',
        loadComponent: () =>
          import('@virteex/accounting/client/feature-journal-entries').then(
            (m) => m.JournalFormPage
          ),
      },
      {
        path: 'general-ledger/new',
        title: 'New General Ledger',
        loadComponent: () =>
          import('@virteex/accounting/client/feature-reporting').then(
            (m) => m.LedgerFormPage
          ),
      },
      {
        path: 'journal-entries',
        title: 'Journal Entries',
        loadComponent: () =>
          import('@virteex/accounting/client/feature-journal-entries').then(
            (m) => m.JournalEntriesPage
          ),
      },
      {
        path: 'daily-journal',
        title: 'Daily Journal',
        loadComponent: () =>
          import('@virteex/accounting/client/feature-journal-entries').then(
            (m) => m.DailyJournalPage
          ),
      },
      {
        path: 'general-ledger',
        title: 'General Ledger',
        loadComponent: () =>
          import('@virteex/accounting/client/feature-reporting').then(
            (m) => m.GeneralLedgerPage
          ),
      },
      {
        path: 'periods',
        title: 'Accounting Periods',
        loadComponent: () =>
          import('@virteex/accounting/client/feature-journal-entries').then((m) => m.PeriodsPage),
      },
      {
        path: 'closing',
        loadChildren: () =>
          import('@virteex/accounting/client/feature-reporting').then((m) => m.CLOSING_ROUTES),
      },
      {
        path: 'reconciliation',
        title: 'Account Reconciliation',
        loadComponent: () =>
          import('@virteex/accounting/client/feature-journal-entries').then((m) => m.AccountReconciliationPage),
      },
      {
        path: 'subsidiary-ledgers',
        title: 'Subsidiary Ledgers',
        loadComponent: () =>
          import('@virteex/accounting/client/feature-reporting').then(
            (m) => m.SubsidiaryLedgersPage
          ),
      },
      {
        path: 'variance-analysis',
        title: 'Variance Analysis',
        loadComponent: () =>
          import('@virteex/accounting/client/feature-reporting').then(
            (m) => m.VarianceAnalysisPage
          ),
      },
      {
        path: 'chart-of-accounts/new',
        title: 'New Account',
        loadComponent: () =>
          import('@virteex/accounting/client/feature-chart-of-accounts').then(
            (m) => m.AccountFormPage
          ),
      },
      {
        path: 'chart-of-accounts/:id/edit',
        title: 'Edit Account',
        loadComponent: () =>
          import('@virteex/accounting/client/feature-chart-of-accounts').then(
            (m) => m.AccountFormPage
          ),
      },
      {
        path: 'journal-entries/new',
        title: 'New Journal Entry',
        loadComponent: () =>
          import('@virteex/accounting/client/feature-journal-entries').then(
            (m) => m.JournalEntryFormPage
          ),
      },
      {
        path: 'journal-entries/import',
        title: 'Import Journal Entries',
        loadComponent: () =>
          import('@virteex/accounting/client/feature-journal-entries').then(
            (m) => m.JournalEntryImportPage
          ),
      },
      {
        path: 'journal-entries/:id/edit',
        title: 'Edit Journal Entry',
        loadComponent: () =>
          import('@virteex/accounting/client/feature-journal-entries').then(
            (m) => m.JournalEntryFormPage
          ),
      },

      {
        path: 'general-ledger/:accountId',
        loadComponent: () =>
          import('@virteex/accounting/client/feature-reporting').then(
            (m) => m.GeneralLedgerPage
          ),
      },

      {
        path: '',
        redirectTo: 'chart-of-accounts',
        pathMatch: 'full',
      },
    ],
  },
];
