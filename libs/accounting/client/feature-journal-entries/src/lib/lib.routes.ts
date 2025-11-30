import { Routes } from '@angular/router';

export const JOURNAL_ENTRIES_ROUTES: Routes = [
  {
    path: 'journals',
    title: 'Journals',
    loadComponent: () => import('./journal-list/journal-list.page').then(m => m.JournalListPage)
  },
  {
    path: 'journals/new',
    title: 'New Journal',
    loadComponent: () => import('./journal-form/journal-form.page').then(m => m.JournalFormPage)
  },
  {
    path: 'journal-entries',
    title: 'Journal Entries',
    loadComponent: () => import('./journal-entries/journal-entries.page').then(m => m.JournalEntriesPage)
  },
  {
    path: 'daily-journal',
    title: 'Daily Journal',
    loadComponent: () => import('./daily-journal/daily-journal.page').then(m => m.DailyJournalPage)
  },
  {
    path: 'periods',
    title: 'Accounting Periods',
    loadComponent: () => import('./periods/periods.page').then(m => m.PeriodsPage)
  },
  {
    path: 'reconciliation',
    title: 'Account Reconciliation',
    loadComponent: () => import('./reconciliation/account-reconciliation/account-reconciliation.page').then(m => m.AccountReconciliationPage)
  },
  {
    path: 'journal-entries/new',
    title: 'New Journal Entry',
    loadComponent: () => import('./journal-entry-form/journal-entry-form.page').then(m => m.JournalEntryFormPage)
  },
  {
    path: 'journal-entries/import',
    title: 'Import Journal Entries',
    loadComponent: () => import('./journal-entries/import/import.page').then(m => m.JournalEntryImportPage)
  },
  {
    path: 'journal-entries/:id/edit',
    title: 'Edit Journal Entry',
    loadComponent: () => import('./journal-entry-form/journal-entry-form.page').then(m => m.JournalEntryFormPage)
  }
];
