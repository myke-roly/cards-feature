import { useState, useEffect } from 'react';
import { CreditCardData, CreditCardState } from '../types/cards.types';
import { CardType, CardVariant, CreditCardStatus } from '../constants/cardTypes';

const VIRTUAL_ENABLED: CreditCardData = {
  id: 'credit-virtual-001',
  type: CardType.CREDIT,
  variant: CardVariant.VIRTUAL,
  status: CreditCardStatus.ENABLED,
  cardNumber: '**** **** **** 4532',
  holderName: 'JUAN CARLOS PEREZ',
  expirationDate: '12/28',
  creditLimit: 50000,
  usedBalance: 18500,
  availableBalance: 31500,
  cutoffDate: '15/01/2026',
  minimumPayment: 925,
  totalPayment: 18500,
};

const PHYSICAL_ENABLED: CreditCardData = {
  id: 'credit-physical-001',
  type: CardType.CREDIT,
  variant: CardVariant.PHYSICAL,
  status: CreditCardStatus.ACCEPTED,
  cardNumber: '**** **** **** 7788',
  holderName: 'JUAN CARLOS PEREZ',
  expirationDate: '06/29',
  creditLimit: 50000,
  usedBalance: 12000,
  availableBalance: 38000,
  cutoffDate: '15/01/2026',
  minimumPayment: 600,
  totalPayment: 12000,
};

// Escenarios para testing
// Cambiar CURRENT_SCENARIO para probar diferentes casos
const SCENARIOS = {
  VIRTUAL_ONLY: {
    virtualCard: VIRTUAL_ENABLED,
    physicalCard: null,
  },
  PHYSICAL_ONLY: {
    virtualCard: null,
    physicalCard: PHYSICAL_ENABLED,
  },
  BOTH: {
    virtualCard: VIRTUAL_ENABLED,
    physicalCard: PHYSICAL_ENABLED,
  },
};

type ScenarioKey = keyof typeof SCENARIOS;

// Cambiar este valor para testing: 'VIRTUAL_ONLY' | 'PHYSICAL_ONLY' | 'BOTH'
const CURRENT_SCENARIO: ScenarioKey = 'BOTH';

interface UseGetCreditCardDataReturn {
  data: CreditCardState;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export const useGetCreditCardData = (): UseGetCreditCardDataReturn => {
  const [data, setData] = useState<CreditCardState>({
    virtualCard: null,
    physicalCard: null,
  });
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = () => {
    setLoading(true);
    setError(null);

    setTimeout(() => {
      setData(SCENARIOS[CURRENT_SCENARIO]);
      setLoading(false);
    }, 800);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return { data, loading, error, refetch: fetchData };
};
