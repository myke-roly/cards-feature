import { useState, useEffect } from 'react';
import { CreditCardData } from '../types/cards.types';
import { CardType } from '../constants/cardTypes';

const FAKE_CREDIT_DATA: CreditCardData = {
  type: CardType.CREDIT,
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

interface UseGetCreditCardDataReturn {
  data: CreditCardData | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export const useGetCreditCardData = (): UseGetCreditCardDataReturn => {
  const [data, setData] = useState<CreditCardData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = () => {
    setLoading(true);
    setError(null);

    setTimeout(() => {
      setData(FAKE_CREDIT_DATA);
      setLoading(false);
    }, 800);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return { data, loading, error, refetch: fetchData };
};
