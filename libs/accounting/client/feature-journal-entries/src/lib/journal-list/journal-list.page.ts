import { Component, inject, signal } from '@angular/core';
// import { JournalsService } from '@app/core/api/journals.service';
// import { Journal } from '@app/core/models/journal.model';
import { RouterLink } from '@angular/router';
import { JournalsService } from '@virteex/accounting/client/data-access';
import { Journal } from '@virteex/accounting/shared/domain';

@Component({
  selector: 'app-journal-list',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './journal-list.page.html',
  styleUrls: ['./journal-list.page.scss']
})
export class JournalListPage {
  private journalsService = inject(JournalsService);

  journals = signal<Journal[]>([]);

  ngOnInit() {
    this.journalsService.getJournals().subscribe(journals => {
      this.journals.set(journals);
    });
  }
}