import { useState, useEffect } from 'react';
import { CreditCardBalance, UseGetBalancesReturn } from '../../types/cards.types';

// Escenarios para testing
const BALANCE_NO_MOVEMENTS: CreditCardBalance = {
  cardId: 'credit-virtual-001',
  creditLimit: 50000,
  usedBalance: 0,
  availableBalance: 50000,
  cashAdvanceLimit: 10000,
  cashAdvanceUsed: 0,
  cashAdvanceAvailable: 10000,
  minimumPayment: 0,
  totalPayment: 0,
  paymentDueDate: '',
  nextCutoffDate: '15/02/2026',
  lastCutoffDate: '15/01/2026',
  hasMovements: false,
  hasSummaries: false,
};

const BALANCE_WITH_MOVEMENTS: CreditCardBalance = {
  cardId: 'credit-virtual-001',
  creditLimit: 50000,
  usedBalance: 18500,
  availableBalance: 31500,
  cashAdvanceLimit: 10000,
  cashAdvanceUsed: 2000,
  cashAdvanceAvailable: 8000,
  minimumPayment: 925,
  totalPayment: 18500,
  paymentDueDate: '01/02/2026',
  nextCutoffDate: '15/02/2026',
  lastCutoffDate: '15/01/2026',
  hasMovements: true,
  hasSummaries: true,
};

// Cambiar para testing: 'NO_MOVEMENTS' | 'WITH_MOVEMENTS'
const CURRENT_SCENARIO = 'WITH_MOVEMENTS';

const SCENARIOS = {
  NO_MOVEMENTS: BALANCE_NO_MOVEMENTS,
  WITH_MOVEMENTS: BALANCE_WITH_MOVEMENTS,
};

export const useGetBalances = (cardId: string): UseGetBalancesReturn => {
  const [data, setData] = useState<CreditCardBalance | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = () => {
    setLoading(true);
    setError(null);

    setTimeout(() => {
      setData(SCENARIOS[CURRENT_SCENARIO]);
      setLoading(false);
    }, 500);
  };

  useEffect(() => {
    fetchData();
  }, [cardId]);

  return { data, loading, error, refetch: fetchData };
};
