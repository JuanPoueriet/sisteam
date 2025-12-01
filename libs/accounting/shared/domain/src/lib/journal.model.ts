import { JournalType } from './journal-enums';

export interface Journal {
  id: string;
  name: string;
  code: string;
  type: JournalType;
  organizationId: string;
}
