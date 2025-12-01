import {
  AccountType,
  AccountNature,
  AccountCategory,
  CashFlowCategory,
  HierarchyType,
  RequiredDimension
} from './account-enums';

export type BlockedSource = 'MANUAL' | 'SUB_LEDGER_AR' | 'SUB_LEDGER_AP' | 'SUB_LEDGER_INV';
export type GaapStandard = 'IFRS' | 'LOCAL_GAAP' | 'US_GAAP';

export interface Account {
  id : string;
  code : string;
  name : string;
  description?: string;
  type: AccountType;
  category: AccountCategory;
  nature: AccountNature;
  balance : number;
  isActive : boolean;
  isSystemAccount : boolean;
  isPostable : boolean;
  createdAt : Date;
  updatedAt : Date;
  organizationId : string;
  parentId: string | null;
  children?: Account[];

  level?: number;
  isExpanded?: boolean;
  hasChildren?: boolean;

  statementMapping?: {
    balanceSheetCategory : string;
    incomeStatementCategory : string;
    cashFlowCategory: CashFlowCategory;
  };
  rules?: {
    requiresReconciliation : boolean;
    isCashOrBank : boolean;
    allowsIntercompany : boolean;
    isFxRevaluation : boolean;
    requiredDimensions: RequiredDimension[];
  };
  advanced?: {
    version : number;
    hierarchyType : string;
    effectiveFrom : Date;
    effectiveTo?: Date;
  };
}