import { InjectionToken } from '@angular/core';

export interface AccountingEnvironment {
  production: boolean;
  apiUrl: string;
  [key: string]: any;
}

export const ACCOUNTING_ENVIRONMENT = new InjectionToken<AccountingEnvironment>('AccountingEnvironment');
