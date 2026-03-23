import { useState, useEffect } from 'react';
import { DebitCardData } from '../../types/cards.types';
import { CardType, CardVariant, DebitCardStatus } from '../../constants/cardTypes';

const FAKE_DEBIT_DATA: DebitCardData = {
  id: 'debit-001',
  type: CardType.DEBIT,
  variant: CardVariant.PHYSICAL,
  status: DebitCardStatus.ACTIVE,
  cardNumber: '**** **** **** 7891',
  holderName: 'JUAN CARLOS PEREZ',
  expirationDate: '06/27',
  availableBalance: 24350.75,
  linkedAccount: 'Cuenta Nómina ****1234',
  lastDeposit: 15000,
  lastDepositDate: '01/03/2026',
};

interface UseDebitCardDataReturn {
  data: DebitCardData | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export const useDebitCardData = (): UseDebitCardDataReturn => {
  const [data, setData] = useState<DebitCardData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = () => {
    setLoading(true);
    setError(null);

    setTimeout(() => {
      setData(FAKE_DEBIT_DATA);
      setLoading(false);
    }, 600);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return { data, loading, error, refetch: fetchData };
};
