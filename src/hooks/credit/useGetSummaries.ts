import { useState, useEffect } from 'react';
import { Summary, SummaryStatus, UseGetSummariesReturn } from '../../types/cards.types';

const EMPTY_SUMMARIES: Summary[] = [];

const SINGLE_SUMMARY: Summary[] = [
  {
    id: 'summary-001',
    cardId: 'credit-virtual-001',
    period: 'Enero 2026',
    cutoffDate: '15/01/2026',
    dueDate: '01/02/2026',
    previousBalance: 0,
    charges: 18500,
    payments: 0,
    interest: 0,
    minimumPayment: 925,
    totalPayment: 18500,
    status: SummaryStatus.PENDING,
    paidAmount: 0,
  },
];

const MULTIPLE_SUMMARIES: Summary[] = [
  {
    id: 'summary-002',
    cardId: 'credit-virtual-001',
    period: 'Febrero 2026',
    cutoffDate: '15/02/2026',
    dueDate: '01/03/2026',
    previousBalance: 18500,
    charges: 12300,
    payments: 5000,
    interest: 150,
    minimumPayment: 1297.50,
    totalPayment: 25950,
    status: SummaryStatus.PENDING,
    paidAmount: 0,
  },
  {
    id: 'summary-001',
    cardId: 'credit-virtual-001',
    period: 'Enero 2026',
    cutoffDate: '15/01/2026',
    dueDate: '01/02/2026',
    previousBalance: 0,
    charges: 18500,
    payments: 0,
    interest: 0,
    minimumPayment: 925,
    totalPayment: 18500,
    status: SummaryStatus.PAID,
    paidAmount: 18500,
  },
];

// Cambiar para testing: 'EMPTY' | 'SINGLE' | 'MULTIPLE'
const CURRENT_SCENARIO = 'SINGLE';

const SCENARIOS = {
  EMPTY: EMPTY_SUMMARIES,
  SINGLE: SINGLE_SUMMARY,
  MULTIPLE: MULTIPLE_SUMMARIES,
};

export const useGetSummaries = (cardId: string): UseGetSummariesReturn => {
  const [data, setData] = useState<Summary[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = () => {
    setLoading(true);
    setError(null);

    setTimeout(() => {
      setData(SCENARIOS[CURRENT_SCENARIO]);
      setLoading(false);
    }, 600);
  };

  useEffect(() => {
    fetchData();
  }, [cardId]);

  return { data, loading, error, refetch: fetchData };
};
