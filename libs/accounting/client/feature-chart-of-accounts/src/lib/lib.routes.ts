import { Routes } from '@angular/router';

export const CHART_OF_ACCOUNTS_ROUTES: Routes = [
  {
    path: '',
    title: 'Chart of Accounts',
    loadComponent: () => import('./chart-of-accounts/chart-of-accounts.page').then(m => m.ChartOfAccountsPage)
  },
  {
    path: 'new',
    title: 'New Account',
    loadComponent: () => import('./account-form/account-form.page').then(m => m.AccountFormPage)
  },
  {
    path: ':id/edit',
    title: 'Edit Account',
    loadComponent: () => import('./account-form/account-form.page').then(m => m.AccountFormPage)
  }
];
