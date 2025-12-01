// app/core/api/accounting.service.ts
import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ACCOUNTING_ENVIRONMENT } from '@virteex/accounting/shared/util-env';
import { Account } from '@virteex/accounting/shared/domain';

@Injectable({
  providedIn: 'root'
})
export class AccountingService {
  private http = inject(HttpClient);
  private apiUrl = `${inject(ACCOUNTING_ENVIRONMENT).apiUrl}/chart-of-accounts`;

  getAccounts(): Observable<Account[]> {
    return this.http.get<Account[]>(this.apiUrl);
  }
}