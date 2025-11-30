import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { LucideAngularModule, BookCopy, BookOpenCheck, CalendarDays, BookText, Library, FileCheck2, ShieldCheck, Users, BarChart3 } from 'lucide-angular';

@Component({
  selector: 'app-accounting-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, LucideAngularModule, TranslateModule],
  templateUrl: './accounting.layout.html',
  styleUrls: ['./accounting.layout.scss']
})
export class AccountingLayout {
  protected readonly ChartOfAccountsIcon = BookCopy;
  protected readonly JournalEntriesIcon = BookOpenCheck;
  protected readonly PeriodsIcon = CalendarDays;
  protected readonly DailyJournalIcon = BookText;
  protected readonly GeneralLedgerIcon = Library;
  protected readonly ClosingIcon = FileCheck2;
  protected readonly ReconciliationIcon = ShieldCheck;
  protected readonly SubsidiaryLedgersIcon = Users;
  protected readonly VarianceAnalysisIcon = BarChart3;
}