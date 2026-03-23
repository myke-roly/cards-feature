import { CardType, CardVariant } from '../constants/cardTypes';
import { CreditCardStatus } from '../constants/creditCardTypes';

export interface CreditCardData {
  id: string;
  type: CardType.CREDIT;
  variant: CardVariant;
  status: CreditCardStatus;
  cardNumber: string;
  holderName: string;
  expirationDate: string;
  creditLimit: number;
  usedBalance: number;
  availableBalance: number;
  cutoffDate: string;
  minimumPayment: number;
  totalPayment: number;
}

export interface CreditCardState {
  virtualCard: CreditCardData | null;
  physicalCard: CreditCardData | null;
}

// Balance types
export interface CreditCardBalance {
  cardId: string;
  creditLimit: number;
  usedBalance: number;
  availableBalance: number;
  cashAdvanceLimit: number;
  cashAdvanceUsed: number;
  cashAdvanceAvailable: number;
  minimumPayment: number;
  totalPayment: number;
  paymentDueDate: string;
  nextCutoffDate: string;
  lastCutoffDate: string;
  hasMovements: boolean;
  hasSummaries: boolean;
}

export interface UseGetBalancesReturn {
  data: CreditCardBalance | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

// Summary types
export enum SummaryStatus {
  PENDING = 'pending',
  PAID = 'paid',
  PARTIAL = 'partial',
  OVERDUE = 'overdue',
}

export interface Summary {
  id: string;
  cardId: string;
  period: string;
  cutoffDate: string;
  dueDate: string;
  previousBalance: number;
  charges: number;
  payments: number;
  interest: number;
  minimumPayment: number;
  totalPayment: number;
  status: SummaryStatus;
  paidAmount: number;
}

export interface UseGetSummariesReturn {
  data: Summary[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

// Movement types
export enum MovementType {
  PURCHASE = 'purchase',
  PAYMENT = 'payment',
  REFUND = 'refund',
  CASH_ADVANCE = 'cash_advance',
  INTEREST = 'interest',
  FEE = 'fee',
}

export interface Movement {
  id: string;
  cardId: string;
  type: MovementType;
  description: string;
  amount: number;
  date: string;
  installments?: {
    current: number;
    total: number;
  };
  merchant?: {
    name: string;
    category: string;
  };
}

export interface UseGetMovementsReturn {
  data: Movement[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}
