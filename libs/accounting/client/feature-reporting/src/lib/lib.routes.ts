import { Routes } from '@angular/router';

export const REPORTING_ROUTES: Routes = [
  {
    path: 'ledgers',
    title: 'Libros Contables',
    loadComponent: () => import('./ledger-list/ledger-list.page').then(m => m.LedgerListPage)
  },
  {
    path: 'general-ledger/new',
    title: 'New General Ledger',
    loadComponent: () => import('./ledger-form/app-ledger-form-page').then(m => m.LedgerFormPage)
  },
  {
    path: 'general-ledger',
    title: 'General Ledger',
    loadComponent: () => import('./general-ledger/general-ledger.page').then(m => m.GeneralLedgerPage)
  },
  {
    path: 'closing',
    loadChildren: () => import('./closing/closing.routes').then(m => m.CLOSING_ROUTES)
  },
  {
    path: 'subsidiary-ledgers',
    title: 'Subsidiary Ledgers',
    loadComponent: () => import('./subsidiary-ledgers/subsidiary-ledgers.page').then(m => m.SubsidiaryLedgersPage)
  },
  {
    path: 'variance-analysis',
    title: 'Variance Analysis',
    loadComponent: () => import('./variance-analysis/variance-analysis.page').then(m => m.VarianceAnalysisPage)
  },
  {
    path: 'general-ledger/:accountId',
    loadComponent: () => import('./general-ledger/general-ledger.page').then(m => m.GeneralLedgerPage)
  }
];
