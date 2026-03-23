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
