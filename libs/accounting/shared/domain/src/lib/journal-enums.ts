export enum JournalEntryStatus {
  DRAFT = 'Draft',
  PENDING_APPROVAL = 'Pending Approval',
  POSTED = 'Posted',
  MODIFIED = 'Modified',
  VOID = 'Void',
  REJECTED = 'Rejected',
}

export enum JournalEntryType {
  MANUAL = 'MANUAL',
  CLOSING_ENTRY = 'CLOSING_ENTRY',
  OPENING_BALANCE = 'OPENING_BALANCE',
  SYSTEM_GENERATED = 'SYSTEM_GENERATED',
  AUDIT_ADJUSTMENT = 'AUDIT_ADJUSTMENT',
}

export enum JournalType {
  SALES = 'SALES',
  PURCHASES = 'PURCHASES',
  CASH = 'CASH',
  BANK = 'BANK',
  GENERAL = 'GENERAL',
}

export enum Frequency {
  DAILY = 'DAILY',
  WEEKLY = 'WEEKLY',
  MONTHLY = 'MONTHLY',
  ANNUALLY = 'ANNUALLY',
}
