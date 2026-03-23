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
