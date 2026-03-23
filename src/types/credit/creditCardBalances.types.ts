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
