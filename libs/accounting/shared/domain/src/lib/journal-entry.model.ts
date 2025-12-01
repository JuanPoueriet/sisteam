import { JournalEntryStatus } from './journal-enums';

export interface JournalEntryLine {
    accountId : string;
    accountCode : string;
    accountName : string;
    debit : number;
    credit : number;
    description?: string;
}

export interface JournalEntry {
    id : string;
    date : string;
    status: JournalEntryStatus;
    lines: JournalEntryLine[];
    totalDebit : number;
    totalCredit : number;
    organizationId : string;
    createdAt : Date;
    updatedAt : Date;
}
